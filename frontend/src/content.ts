export const getMoodDeltaMessage = (delta: number): string => {
    if (delta > 0) return 'You noticed a lighter feeling after writing. A small shift worth noticing.';
    if (delta === 0) return 'Your mood stayed steady. Making space for your thoughts still matters.';
    return "Writing can bring feelings to the surface. You haven't failed. A gentle pause or some support may help.";
};

export const crisisSupportResources = {
    nationalHotline: "1-800-656-4673",
    victimConnect: "Confidential crime victim support line available 24/7"
};
