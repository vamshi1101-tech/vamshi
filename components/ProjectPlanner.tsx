import React, { useState, useMemo } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { Product, ProjectRecommendation } from '../types';
import { PRODUCTS } from '../constants';
import { useCart } from '../hooks/useCart';
import { useApp } from '../context/AppContext';
import { ProductCard } from './ProductCard';
import { Icon } from './Icon';

type PlannerState = 'wizard' | 'loading' | 'results' | 'error';
type WizardStep = 1 | 2 | 3 | 4 | 5;

const STEPS: { num: WizardStep, title: string, icon: string }[] = [
    { num: 1, title: 'Project Type', icon: 'home-modern' },
    { num: 2, title: 'Location', icon: 'map-pin' },
    { num: 3, title: 'Energy Use', icon: 'bolt' },
    { num: 4, title: 'Priorities', icon: 'sparkles' },
    { num: 5, title: 'Review', icon: 'check' },
];

const projectTypes = [
  { id: 'home', name: 'Home (Grid-Tied)', icon: 'home-modern' },
  { id: 'off-grid', name: 'Off-Grid (Cabin/RV)', icon: 'bolt' },
  { id: 'commercial', name: 'Commercial Building', icon: 'building-office' },
];

const budgetOptions = [
  { id: 'any', name: 'Any Budget' },
  { id: 'economy', name: 'Economy (Under ₹50,000)' },
  { id: 'standard', name: 'Standard (₹50,000 - ₹2,00,000)' },
  { id: 'premium', name: 'Premium (Over ₹2,00,000)' },
];

const priorityOptions = [
  { id: 'none', name: 'Balanced Recommendation' },
  { id: 'power', name: 'Maximum Power Output' },
  { id: 'warranty', name: 'Longest Warranty' },
  { id: 'installation', name: 'Easiest Installation' },
];

const APPLIANCE_DATA = {
  led_bulb: { name: 'LED Bulb', icon: 'light-bulb', watts: 10 },
  fan: { name: 'Ceiling Fan', icon: 'bolt', watts: 75 },
  refrigerator: { name: 'Refrigerator', icon: 'bolt', watts: 200 },
  tv: { name: 'Television', icon: 'tv', watts: 150 },
  ac: { name: 'Air Conditioner (1.5 Ton)', icon: 'snowflake', watts: 1500 },
  washing_machine: { name: 'Washing Machine', icon: 'bolt', watts: 500 },
  water_pump: { name: 'Water Pump (0.5 HP)', icon: 'bolt', watts: 375 },
} as const;

type ApplianceName = keyof typeof APPLIANCE_DATA;

interface Appliance {
  id: string;
  name: ApplianceName;
  quantity: number;
  hours: number;
}

const loadingMessages = [
    "Analyzing your energy needs...",
    "Factoring in local sunlight conditions...",
    "Selecting the most efficient solar panels...",
    "Matching inverters and batteries...",
    "Calculating total system cost...",
    "Finalizing your personalized kit...",
];

export const ProjectPlanner: React.FC = () => {
  const { onNavigate, showToast } = useApp();
  const [plannerState, setPlannerState] = useState<PlannerState>('wizard');
  const [currentStep, setCurrentStep] = useState<WizardStep>(1);

  // Wizard state
  const [projectType, setProjectType] = useState<string | null>(null);
  const [location, setLocation] = useState<string>('');
  const [appliances, setAppliances] = useState<Appliance[]>([
    { id: '1', name: 'led_bulb', quantity: 10, hours: 6 },
    { id: '2', name: 'fan', quantity: 4, hours: 8 },
    { id: '3', name: 'refrigerator', quantity: 1, hours: 8 },
    { id: '4', name: 'tv', quantity: 1, hours: 4 },
  ]);
  const [budget, setBudget] = useState<string>('any');
  const [priority, setPriority] = useState<string>('none');
  
  // Results state
  const [recommendation, setRecommendation] = useState<ProjectRecommendation | null>(null);
  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);
  const [currentLoadingMessage, setCurrentLoadingMessage] = useState(loadingMessages[0]);
  const { addToCart } = useCart();

  const totalDailyEnergy = useMemo(() => {
    const totalWattsHour = appliances.reduce((total, app) => {
      const wattage = APPLIANCE_DATA[app.name].watts;
      return total + (wattage * app.quantity * app.hours);
    }, 0);
    return totalWattsHour / 1000;
  }, [appliances]);

  const resetPlanner = () => {
    setPlannerState('wizard');
    setCurrentStep(1);
    setProjectType(null);
    setLocation('');
    setBudget('any');
    setPriority('none');
    setRecommendation(null);
    setRecommendedProducts([]);
  };

  const handleNext = () => {
    // Validation before proceeding
    if (currentStep === 1 && !projectType) {
        showToast('Please select a project type.', 'error');
        return;
    }
    if (currentStep === 2 && !location.trim()) {
        showToast('Please enter your city.', 'error');
        return;
    }
    if (currentStep === 3 && totalDailyEnergy <= 0) {
        showToast('Please add appliances to estimate energy usage.', 'error');
        return;
    }
    if (currentStep < 5) {
        setCurrentStep(prev => (prev + 1) as WizardStep);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
        setCurrentStep(prev => (prev - 1) as WizardStep);
    }
  };

  const handleGenerateRecommendation = async () => {
    setPlannerState('loading');
    let messageIndex = 0;
    const intervalId = setInterval(() => {
        messageIndex = (messageIndex + 1) % loadingMessages.length;
        setCurrentLoadingMessage(loadingMessages[messageIndex]);
    }, 2000);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const productContext = JSON.stringify(
        PRODUCTS.map(p => ({ id: p.id, name: p.name, category: p.category, price: p.price, powerOutput: p.powerOutput, voltage: p.voltage, specs: p.specs })), null, 2
      );
      
      const prompt = `A customer in ${location} needs a solar solution for a "${projectTypes.find(p=>p.id === projectType)?.name}" project with an estimated daily energy consumption of ${totalDailyEnergy.toFixed(2)} kWh. Their budget preference is "${budgetOptions.find(b => b.id === budget)?.name}" and their main priority is "${priorityOptions.find(p => p.id === priority)?.name}". 
      
      IMPORTANT: Consider the user's location (${location}) when estimating the required solar panel capacity, as solar irradiance varies geographically. Acknowledge this in your rationale.
      
      Based on the following product catalog, design a complete and compatible kit (solar panels, inverter, batteries). Recommend specific product IDs and quantities. Provide a brief summary, a rationale for your choices (especially how the kit meets the specified energy needs, location, budget, and priority), and the total estimated cost. Product Catalog: ${productContext}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT, properties: {
              summary: { type: Type.STRING }, rationale: { type: Type.STRING },
              kit: { type: Type.ARRAY, items: {
                type: Type.OBJECT, properties: { productId: { type: Type.INTEGER }, quantity: { type: Type.INTEGER } }, required: ['productId', 'quantity'],
              }},
              estimatedCost: { type: Type.NUMBER }
            }, required: ["summary", "rationale", "kit", "estimatedCost"],
          },
        },
      });
      
      const result = JSON.parse(response.text) as ProjectRecommendation;
      setRecommendation(result);
      const productsInKit = result.kit.map(item => PRODUCTS.find(p => p.id === item.productId)).filter((p): p is Product => p !== undefined);
      setRecommendedProducts(productsInKit);
      setPlannerState('results');
    } catch (error) {
      console.error("Error generating recommendation:", error);
      setPlannerState('error');
    } finally {
        clearInterval(intervalId);
    }
  };
  
  const renderWizardStep = () => {
    switch (currentStep) {
        case 1: return <StepProjectType selected={projectType} onSelect={setProjectType} />;
        case 2: return <StepLocation location={location} onLocationChange={setLocation} />;
        case 3: return <StepEnergyUse appliances={appliances} setAppliances={setAppliances} totalEnergy={totalDailyEnergy} />;
        case 4: return <StepPriorities budget={budget} onBudgetChange={setBudget} priority={priority} onPriorityChange={setPriority} />;
        case 5: return <StepReview data={{projectType, location, totalDailyEnergy, budget, priority}} />;
        default: return null;
    }
  }

  const renderContent = () => {
    switch (plannerState) {
      case 'wizard':
        return (
            <div className="max-w-4xl mx-auto">
                <ProgressBar currentStep={currentStep} />
                <div className="bg-white p-8 rounded-lg shadow-xl border border-slate-200 mt-6 min-h-[450px]">
                    {renderWizardStep()}
                </div>
                <div className="flex justify-between mt-6">
                    <button onClick={handleBack} disabled={currentStep === 1} className="px-6 py-2 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed">
                        Back
                    </button>
                    {currentStep < 5 ? (
                        <button onClick={handleNext} className="px-6 py-2 rounded-lg bg-sky-500 text-white font-semibold hover:bg-sky-600">
                            Next
                        </button>
                    ) : (
                         <button onClick={handleGenerateRecommendation} className="bg-green-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-600">
                            Design My System
                        </button>
                    )}
                </div>
            </div>
        );
      case 'loading':
        return (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-sky-500 mx-auto mb-6"></div>
            <h2 className="text-3xl font-bold text-slate-800">Generating your custom plan...</h2>
            <p className="text-slate-600 mt-4 transition-opacity duration-500">{currentLoadingMessage}</p>
          </div>
        );
      case 'results':
        return <ResultsView recommendation={recommendation} products={recommendedProducts} onAddToCart={() => {
            if (recommendation) {
                recommendation.kit.forEach(item => {
                    const product = PRODUCTS.find(p => p.id === item.productId);
                    if(product) { addToCart(product, item.quantity); }
                });
                showToast('Full kit added to your cart!', 'success');
                onNavigate('cart');
            }
        }} onReset={resetPlanner} />;
      case 'error':
        return (
             <div className="text-center py-20">
                <h2 className="text-3xl font-bold text-red-600">Something Went Wrong</h2>
                <p className="text-slate-600 mt-4">We couldn't generate your recommendation. Please try again later.</p>
                <button onClick={resetPlanner} className="mt-6 bg-sky-500 text-white font-semibold py-3 px-6 rounded-lg hover:bg-sky-600 transition-colors">
                    Try Again
                </button>
            </div>
        );
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {plannerState === 'wizard' && <h1 className="text-4xl font-bold text-slate-800 text-center mb-4">AI Solar Project Planner</h1>}
        {renderContent()}
      </div>
    </div>
  );
};


// --- Sub-components for Wizard Steps ---

const ProgressBar: React.FC<{currentStep: WizardStep}> = ({currentStep}) => (
    <div className="w-full">
        <div className="flex">
            {STEPS.map((step, index) => (
                <React.Fragment key={step.num}>
                    <div className="flex items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${currentStep >= step.num ? 'bg-sky-500 text-white' : 'bg-slate-200 text-slate-500'}`}>
                            {currentStep > step.num ? <Icon name="check" className="w-6 h-6"/> : <Icon name={step.icon} className="w-5 h-5"/>}
                        </div>
                        <div className={`text-xs text-center mt-2 absolute top-10 w-20 -ml-5 ${currentStep >= step.num ? 'text-slate-800 font-semibold' : 'text-slate-500'}`}>{step.title}</div>
                    </div>
                    {index < STEPS.length - 1 && (
                        <div className={`flex-1 h-1 self-center mx-2 transition-colors duration-300 ${currentStep > step.num ? 'bg-sky-500' : 'bg-slate-200'}`}></div>
                    )}
                </React.Fragment>
            ))}
        </div>
    </div>
);


const StepHeader: React.FC<{title: string; subtitle: string}> = ({title, subtitle}) => (
    <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-slate-800">{title}</h2>
        <p className="text-slate-500 mt-1">{subtitle}</p>
    </div>
)

const StepProjectType: React.FC<{selected: string | null; onSelect: (id: string) => void;}> = ({selected, onSelect}) => (
    <div>
        <StepHeader title="What type of project are you planning?" subtitle="This helps us choose the right core components for your system."/>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {projectTypes.map(type => (
            <button key={type.id} onClick={() => onSelect(type.id)} className={`p-6 rounded-lg border-2 text-left transition-all duration-200 transform hover:-translate-y-1 ${selected === type.id ? 'border-sky-500 bg-sky-50 shadow-lg' : 'border-slate-200 bg-white hover:border-sky-400'}`}>
                <Icon name={type.icon} className="w-8 h-8 text-sky-600 mb-2" />
                <h3 className="font-bold text-lg text-slate-800">{type.name}</h3>
            </button>
            ))}
        </div>
    </div>
);

const StepLocation: React.FC<{location: string, onLocationChange: (loc: string) => void}> = ({location, onLocationChange}) => (
    <div>
        <StepHeader title="Where is your project located?" subtitle="Your city helps us estimate local sunlight to recommend the right number of panels."/>
        <div className="max-w-md mx-auto">
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Icon name="map-pin" className="w-5 h-5 text-slate-400"/>
                </div>
                <input 
                    type="text" 
                    value={location}
                    onChange={e => onLocationChange(e.target.value)}
                    placeholder="e.g., Mumbai, New Delhi, Bengaluru"
                    className="w-full p-4 pl-10 text-lg border-2 border-slate-300 rounded-lg focus:ring-sky-500 focus:border-sky-500"
                />
            </div>
            <p className="text-xs text-slate-400 text-center mt-2">This is used to estimate solar irradiance. We don't store your precise location.</p>
        </div>
    </div>
);


const StepEnergyUse: React.FC<{appliances: Appliance[], setAppliances: React.Dispatch<React.SetStateAction<Appliance[]>>, totalEnergy: number}> = ({appliances, setAppliances, totalEnergy}) => {
    const {showToast} = useApp();

    const handleApplianceChange = (id: string, field: 'quantity' | 'hours', value: string) => {
        const numValue = parseInt(value, 10);
        if (isNaN(numValue) && value !== '') return;

        setAppliances(currentAppliances =>
        currentAppliances.map(app =>
            app.id === id ? { ...app, [field]: value === '' ? 0 : Math.max(0, numValue) } : app
        )
        );
    };

    const addAppliance = (name: ApplianceName) => {
        if (appliances.some(app => app.name === name)) {
        showToast('Appliance already in list.', 'info');
        return;
        }
        const newAppliance: Appliance = { id: Date.now().toString(), name, quantity: 1, hours: 1 };
        setAppliances(prev => [...prev, newAppliance]);
    };

    const removeAppliance = (id: string) => {
        setAppliances(prev => prev.filter(app => app.id !== id));
    };

    return (
        <div>
            <StepHeader title="Calculate your daily energy use" subtitle="Add your appliances to get a consumption estimate."/>
             <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
                {appliances.map(app => (
                <div key={app.id} className="grid grid-cols-12 items-center gap-2 border-b pb-3 last:border-0 last:pb-0">
                    <div className="col-span-12 sm:col-span-4 flex items-center gap-2">
                    <Icon name={APPLIANCE_DATA[app.name].icon} className="w-5 h-5 text-slate-500" />
                    <span className="font-medium text-slate-700">{APPLIANCE_DATA[app.name].name}</span>
                    </div>
                    <div className="col-span-5 sm:col-span-3">
                    <label className="text-xs text-slate-500">Quantity</label>
                    <input type="number" value={app.quantity} onChange={e => handleApplianceChange(app.id, 'quantity', e.target.value)} className="w-full p-2 border rounded-md text-sm" min="0" />
                    </div>
                    <div className="col-span-5 sm:col-span-3">
                    <label className="text-xs text-slate-500">Hours/Day</label>
                    <input type="number" value={app.hours} onChange={e => handleApplianceChange(app.id, 'hours', e.target.value)} className="w-full p-2 border rounded-md text-sm" min="0" max="24" />
                    </div>
                    <div className="col-span-2 sm:col-span-2 text-right">
                        <button onClick={() => removeAppliance(app.id)} className="p-2 text-red-400 hover:text-red-600">
                        <Icon name="trash" className="w-5 h-5"/>
                        </button>
                    </div>
                </div>
                ))}
            </div>
            <div className="mt-4 pt-4 border-t flex flex-wrap justify-between items-center gap-4">
                <select onChange={(e) => addAppliance(e.target.value as ApplianceName)} value="" className="p-2 border rounded-md text-slate-700">
                    <option value="" disabled>+ Add Appliance</option>
                    {Object.keys(APPLIANCE_DATA).map(key => (
                        <option key={key} value={key}>{APPLIANCE_DATA[key as ApplianceName].name}</option>
                    ))}
                </select>
                <div className="text-right">
                    <p className="text-sm text-slate-500">Total Estimated Consumption</p>
                    <p className="text-2xl font-bold text-sky-600">{totalEnergy.toFixed(2)} kWh / day</p>
                </div>
            </div>
        </div>
    );
}

const StepPriorities: React.FC<{budget: string, onBudgetChange: (b: string) => void, priority: string, onPriorityChange: (p: string) => void}> = ({budget, onBudgetChange, priority, onPriorityChange}) => (
    <div>
        <StepHeader title="What are your priorities?" subtitle="This helps us fine-tune the recommendation to your liking."/>
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium text-slate-700 mb-3">Budget Preference</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {budgetOptions.map(option => (
                        <button key={option.id} onClick={() => onBudgetChange(option.id)} className={`p-4 rounded-lg border-2 text-left transition-all ${budget === option.id ? 'border-sky-500 bg-sky-50' : 'border-slate-200 bg-white hover:border-sky-400'}`}>
                            <h4 className="font-semibold text-slate-800">{option.name}</h4>
                        </button>
                    ))}
                </div>
            </div>
            <div>
                <h3 className="text-lg font-medium text-slate-700 mb-3">Key Priority</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {priorityOptions.map(option => (
                        <button key={option.id} onClick={() => onPriorityChange(option.id)} className={`p-4 rounded-lg border-2 text-left transition-all ${priority === option.id ? 'border-sky-500 bg-sky-50' : 'border-slate-200 bg-white hover:border-sky-400'}`}>
                            <h4 className="font-semibold text-slate-800">{option.name}</h4>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    </div>
);

const StepReview: React.FC<{data: any}> = ({data}) => (
    <div>
        <StepHeader title="Review Your Plan" subtitle="Please confirm your details below before we generate your custom system."/>
        <div className="max-w-md mx-auto bg-slate-50 p-6 rounded-lg border">
            <ul className="space-y-3 text-slate-700">
                <li className="flex justify-between items-center">
                    <span className="font-semibold">Project Type:</span>
                    <span className="text-right">{projectTypes.find(p => p.id === data.projectType)?.name}</span>
                </li>
                 <li className="flex justify-between items-center">
                    <span className="font-semibold">Location:</span>
                    <span className="text-right">{data.location}</span>
                </li>
                <li className="flex justify-between items-center">
                    <span className="font-semibold">Daily Energy:</span>
                    <span className="font-bold text-sky-600 text-right">{data.totalDailyEnergy.toFixed(2)} kWh</span>
                </li>
                <li className="flex justify-between items-center">
                    <span className="font-semibold">Budget:</span>
                    <span className="text-right">{budgetOptions.find(b => b.id === data.budget)?.name}</span>
                </li>
                 <li className="flex justify-between items-center">
                    <span className="font-semibold">Priority:</span>
                    <span className="text-right">{priorityOptions.find(p => p.id === data.priority)?.name}</span>
                </li>
            </ul>
        </div>
    </div>
);


const ResultsView: React.FC<{recommendation: ProjectRecommendation | null, products: Product[], onAddToCart: () => void, onReset: () => void}> = ({recommendation, products, onAddToCart, onReset}) => {
    if (!recommendation) return null;
    return (
      <div>
        <div className="flex flex-col md:flex-row justify-between items-start mb-12 gap-4">
            <div className="text-center md:text-left mx-auto md:mx-0">
                <h1 className="text-4xl font-bold text-slate-800">Your AI-Generated Solar Plan</h1>
                <p className="mt-4 text-lg text-slate-600 max-w-2xl">{recommendation.summary}</p>
            </div>
            <button onClick={onReset} className="flex-shrink-0 flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 mx-auto md:mx-0">
                <Icon name="arrow-path" className="w-4 h-4" />
                Start Over
            </button>
        </div>
        <div className="max-w-5xl mx-auto">
          <div className="bg-sky-50 p-6 rounded-lg shadow-md border border-sky-200 mb-8">
            <h3 className="text-xl font-semibold text-sky-800 mb-2 flex items-center gap-2"><Icon name="sparkles" className="w-5 h-5" /> AI Rationale</h3>
            <p className="text-sky-900">{recommendation.rationale}</p>
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-6">Recommended Kit</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
             {products.map(p => (
                <ProductCard key={p.id} product={p} />
             ))}
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg border text-center">
             <p className="text-slate-600 text-lg">Total Estimated Cost</p>
             <p className="text-4xl font-extrabold text-slate-900 my-2">₹{recommendation.estimatedCost.toLocaleString('en-IN')}</p>
             <button onClick={onAddToCart} className="bg-green-500 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-green-600 transition-colors mt-4">
                Add Full Kit to Cart
             </button>
          </div>
        </div>
      </div>
    );
}