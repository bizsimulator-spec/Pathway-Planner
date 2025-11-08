
import React, { useState } from 'react';
import { PathwayCategory, Goal, Milestone, MilestoneStatus } from '../types';
import { useAppContext } from '../context/AppContext';
import { PATHWAY_CATEGORIES } from '../constants';
import { suggestMilestones } from '../services/geminiService';

interface AddGoalFormProps {
  userId: string;
  onGoalAdded: () => void;
}

const AddGoalForm: React.FC<AddGoalFormProps> = ({ userId, onGoalAdded }) => {
  const { addGoal } = useAppContext();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<PathwayCategory>(PathwayCategory.EMPLOYMENT);
  const [suggestedMilestones, setSuggestedMilestones] = useState<string[]>([]);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);

  const handleGetSuggestions = async () => {
    if (!title) return;
    setIsLoadingSuggestions(true);
    const suggestions = await suggestMilestones(title);
    setSuggestedMilestones(suggestions);
    setIsLoadingSuggestions(false);
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    const newMilestones: Milestone[] = suggestedMilestones.map((mTitle, index) => ({
      id: `new-m-${Date.now()}-${index}`,
      title: mTitle,
      status: MilestoneStatus.PENDING
    }));

    const newGoal: Goal = {
      id: `goal-${Date.now()}`,
      userId,
      title,
      category,
      milestones: newMilestones,
    };

    addGoal(newGoal);
    setTitle('');
    setCategory(PathwayCategory.EMPLOYMENT);
    setSuggestedMilestones([]);
    onGoalAdded();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md space-y-4">
      <h3 className="text-xl font-bold">Add a New Goal</h3>
      <div>
        <label htmlFor="goalTitle" className="block text-sm font-medium text-gray-700">What do you want to achieve?</label>
        <input
          type="text"
          id="goalTitle"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
          placeholder="e.g., Learn to bake a cake"
        />
      </div>

      <div>
        <span className="block text-sm font-medium text-gray-700">Which area of life is this for?</span>
        <div className="mt-2 grid grid-cols-2 md:grid-cols-4 gap-4">
          {PATHWAY_CATEGORIES.map(cat => (
            <button
              type="button"
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`p-4 flex flex-col items-center justify-center rounded-lg border-2 ${category === cat.id ? 'border-primary bg-indigo-50' : 'border-gray-200 bg-white'}`}
            >
              <div className="text-primary">{cat.icon}</div>
              <span className="mt-2 text-sm font-semibold">{cat.id}</span>
            </button>
          ))}
        </div>
      </div>
      
       <div>
        <button
          type="button"
          onClick={handleGetSuggestions}
          disabled={!title || isLoadingSuggestions}
          className="w-full flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-primary bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50"
        >
          {isLoadingSuggestions ? (
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M12 18a1.5 1.5 0 0 0 1.5-1.5v-1.5a1.5 1.5 0 0 0-3 0V15A1.5 1.5 0 0 0 12 18z"/><path d="M12 6a1.5 1.5 0 0 0-1.5 1.5v3a1.5 1.5 0 0 0 3 0v-3A1.5 1.5 0 0 0 12 6z"/></svg>
          )}
          {isLoadingSuggestions ? 'Thinking...' : 'Help me make steps (AI)'}
        </button>
      </div>

      {suggestedMilestones.length > 0 && (
        <div>
          <h4 className="font-semibold text-gray-700">Suggested Steps:</h4>
          <ul className="list-disc list-inside mt-2 bg-indigo-50 p-4 rounded-md">
            {suggestedMilestones.map((m, i) => <li key={i}>{m}</li>)}
          </ul>
        </div>
      )}

      <button
        type="submit"
        disabled={!title}
        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-focus focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:bg-gray-400"
      >
        Add Goal
      </button>
    </form>
  );
};

export default AddGoalForm;
