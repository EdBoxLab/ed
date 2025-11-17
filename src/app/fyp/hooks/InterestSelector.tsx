
import React, { useState } from 'react';
import { TagCloseIcon, ArrowUpIcon } from '../MediaIcons';
import { SUGGESTED_INTEREST_CATEGORIES } from '../constants';

interface InterestSelectorProps {
  onInterestsSelected: (interests: string[]) => void;
}

export const InterestSelector: React.FC<InterestSelectorProps> = ({ onInterestsSelected }) => {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [openCategory, setOpenCategory] = useState<string | null>(SUGGESTED_INTEREST_CATEGORIES[0].name);
  const minSelection = 5;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleAddInterest = (interestToAdd?: string) => {
    const newInterest = (interestToAdd || inputValue).trim();
    if (newInterest && !selectedInterests.some(i => i.toLowerCase() === newInterest.toLowerCase())) {
        setSelectedInterests(prev => [...prev, newInterest]);
    }
    setInputValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddInterest();
    }
  };

  const handleRemoveInterest = (interestToRemove: string) => {
    setSelectedInterests(prev => prev.filter(i => i !== interestToRemove));
  };

  const handleSubmit = () => {
    if (selectedInterests.length >= minSelection) {
      onInterestsSelected(selectedInterests);
    }
  };

  const canContinue = selectedInterests.length >= minSelection;

  return (
    <>
    <style>{`
        @keyframes pop-in {
            0% { transform: scale(0.5); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
        }
        .animate-pop-in {
            animation: pop-in 0.2s ease-out forwards;
        }
    `}</style>
    <div className="h-full w-full bg-gray-900 text-white flex flex-col p-6">
        <div className="text-center pt-8 pb-4 flex-shrink-0">
            <h1 className="text-2xl sm:text-3xl font-bold">Personalize Your Feed</h1>
            <p className="text-gray-400 mt-2">Add at least {minSelection} topics you're interested in.</p>
        </div>
        
        <div className="mb-4 flex-shrink-0">
            <input
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder="Type a topic and press Enter"
                className="w-full bg-gray-800 border-2 border-gray-700 rounded-lg py-3 px-4 focus:outline-none focus:border-purple-500 transition-colors"
            />
        </div>

        <div className="flex-grow overflow-y-auto min-h-0 py-2 border-y border-gray-800">
             <div className="flex flex-wrap gap-2 mb-4">
                {selectedInterests.map(interest => (
                    <div
                        key={interest}
                        className="bg-purple-600 rounded-full py-1.5 px-4 text-sm font-semibold flex items-center gap-2 animate-pop-in"
                    >
                        <span>{interest}</span>
                        <button
                            onClick={() => handleRemoveInterest(interest)}
                            className="text-purple-200 hover:text-white"
                            aria-label={`Remove ${interest}`}
                        >
                            <TagCloseIcon className="h-4 w-4" />
                        </button>
                    </div>
                ))}
            </div>
            {selectedInterests.length > 0 && <div className="border-b border-gray-800 mb-4"></div>}

            <h2 className="text-lg font-semibold text-gray-300 mb-2 px-1">Or pick some suggestions</h2>
            <div className="space-y-2">
                {SUGGESTED_INTEREST_CATEGORIES.map(category => (
                <div key={category.name} className="bg-gray-800 rounded-lg overflow-hidden">
                    <button
                    onClick={() => setOpenCategory(openCategory === category.name ? null : category.name)}
                    className="w-full text-left flex justify-between items-center p-3 hover:bg-gray-700/50 transition-colors"
                    aria-expanded={openCategory === category.name}
                    >
                    <span className="font-semibold">{category.name}</span>
                    <span className={`transform transition-transform duration-200 ${openCategory === category.name ? 'rotate-0' : 'rotate-180'}`}>
                        <ArrowUpIcon />
                    </span>
                    </button>
                    {openCategory === category.name && (
                    <div className="p-3 bg-black/20">
                        <div className="flex flex-wrap gap-2">
                        {category.interests.map(interest => {
                            const isSelected = selectedInterests.some(i => i.toLowerCase() === interest.toLowerCase());
                            return (
                            <button
                                key={interest}
                                onClick={() => handleAddInterest(interest)}
                                disabled={isSelected}
                                className={`py-1.5 px-3 rounded-full text-sm font-medium transition-all duration-200 border ${
                                isSelected
                                    ? 'bg-purple-600 border-purple-500 text-white cursor-default'
                                    : 'bg-gray-700 border-gray-600 hover:bg-gray-600 hover:border-gray-500 text-gray-200'
                                }`}
                            >
                                {isSelected ? '✓ ' : '+ '}{interest}
                            </button>
                            );
                        })}
                        </div>
                    </div>
                    )}
                </div>
                ))}
            </div>

        </div>
        <div className="flex-shrink-0 pt-4">
            <p className="text-center text-sm text-gray-400 mb-4">
                {selectedInterests.length} / {minSelection} selected
            </p>
            <button
                onClick={handleSubmit}
                disabled={!canContinue}
                className={`w-full font-bold py-4 px-6 rounded-lg transition-colors duration-300 transform active:scale-95 ${
                    canContinue
                        ? 'bg-purple-600 hover:bg-purple-700'
                        : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                }`}
            >
                Continue
            </button>
        </div>
    </div>
    </>
  );
};
