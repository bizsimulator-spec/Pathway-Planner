
import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';

interface ProfileSetupWizardProps {
    onCancel: () => void;
}

const AVATAR_OPTIONS = [
    'https://i.pravatar.cc/150?u=a',
    'https://i.pravatar.cc/150?u=b',
    'https://i.pravatar.cc/150?u=c',
    'https://i.pravatar.cc/150?u=d',
    'https://i.pravatar.cc/150?u=e',
    'https://i.pravatar.cc/150?u=f',
];

const ProfileSetupWizard: React.FC<ProfileSetupWizardProps> = ({ onCancel }) => {
    const { createServiceUser } = useAppContext();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        avatar: AVATAR_OPTIONS[0],
        accessibilityPrefs: {
            textSize: 'standard' as 'standard' | 'large',
        },
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
    
    const handleNext = () => setStep(prev => prev + 1);
    const handleBack = () => setStep(prev => prev - 1);

    const handleSubmit = () => {
        if (!formData.name || !formData.phone) return;
        createServiceUser(formData);
    };

    const renderStep = () => {
        switch (step) {
            case 1: // Basic Info
                return (
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-center">Tell us about yourself</h3>
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                            <input type="text" name="name" id="name" value={formData.name} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
                        </div>
                        <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                            <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
                        </div>
                        <button onClick={handleNext} disabled={!formData.name || !formData.phone} className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-focus focus:outline-none disabled:bg-gray-400">Next</button>
                    </div>
                );
            case 2: // Accessibility
                return (
                    <div className="space-y-4">
                         <h3 className="text-lg font-semibold text-center">Accessibility Settings</h3>
                         <p className="text-sm text-gray-600 text-center">Choose a text size that is comfortable for you.</p>
                         <div className="flex gap-4">
                            <button onClick={() => setFormData(p => ({...p, accessibilityPrefs: { textSize: 'standard' }}))} className={`flex-1 p-4 rounded-md border-2 ${formData.accessibilityPrefs.textSize === 'standard' ? 'border-primary bg-indigo-50' : 'border-gray-200'}`}>Standard Text</button>
                            <button onClick={() => setFormData(p => ({...p, accessibilityPrefs: { textSize: 'large' }}))} className={`flex-1 p-4 rounded-md border-2 text-lg ${formData.accessibilityPrefs.textSize === 'large' ? 'border-primary bg-indigo-50' : 'border-gray-200'}`}>Large Text</button>
                         </div>
                        <div className="flex gap-4 mt-4">
                           <button onClick={handleBack} className="flex-1 flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">Back</button>
                           <button onClick={handleNext} className="flex-1 flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-focus">Next</button>
                        </div>
                    </div>
                );
            case 3: // Avatar
                return (
                     <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-center">Choose your avatar</h3>
                        <div className="grid grid-cols-3 gap-4 justify-items-center">
                            {AVATAR_OPTIONS.map(avatarUrl => (
                                <button key={avatarUrl} onClick={() => setFormData(p => ({...p, avatar: avatarUrl}))} className={`rounded-full p-1 border-4 ${formData.avatar === avatarUrl ? 'border-primary' : 'border-transparent'}`}>
                                    <img src={avatarUrl} alt="avatar" className="w-20 h-20 rounded-full" />
                                </button>
                            ))}
                        </div>
                        <div className="flex gap-4 mt-4">
                           <button onClick={handleBack} className="flex-1 flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">Back</button>
                           <button onClick={handleSubmit} className="flex-1 flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-secondary hover:bg-secondary-focus">Finish Setup</button>
                        </div>
                    </div>
                );
            default: return null;
        }
    };
    
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-700">Create Your Profile</h2>
                <button onClick={onCancel} className="text-sm text-gray-500 hover:text-gray-800">Cancel</button>
            </div>
            {renderStep()}
        </div>
    );
};

export default ProfileSetupWizard;
