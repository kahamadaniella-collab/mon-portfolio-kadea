function calculerGainJournalier(heures)
if (heures <= 8) {
    return heures * 25;
} else {
    const heuresSupplémentaires = heures-8
    return 200 + (heuresSupplémentaires *37.5)
}
