import React, { useMemo } from "react";
import FastPass from "./FastPass";
import { JLPT_N1_FASTPASS_TANGO, JLPT_N2_FASTPASS_TANGO, N1ExtraWords, N2ExtraWords } from "../../consts";
import { parseRuby } from "../../utils/music/rubyParser";
import { useSearchParams } from "react-router-dom";

type VocabularySource = 'FASTPASS' | 'EXTRA';
type VocabularyLevel = 'N1' | 'N2' | 'N3';

const FastPassPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const vocabularySourceParam: VocabularySource = (searchParams.get("source") as VocabularySource);
  const vocabularyLevelParam: VocabularyLevel = (searchParams.get("level") as VocabularyLevel);
  const vocabularyList = vocabularySourceParam === "EXTRA" 
      ? (vocabularyLevelParam === "N1" ? N1ExtraWords : N2ExtraWords) 
      : (vocabularyLevelParam === "N1" ? JLPT_N1_FASTPASS_TANGO : JLPT_N2_FASTPASS_TANGO);
  const [startId, setStartId] = React.useState(1);
  const [endId, setEndId] = React.useState(60);
  const [filteredWord, setFilteredWord] = React.useState<TangoWord | null>(null);
  const [importantOnly, setImportantOnly] = React.useState(false);
  const [randomWords, setRandomWords] = React.useState(false);
  const [numberOfImportantWords, setNumberOfImportantWords] = React.useState(0);

  const allSearchableItems = useMemo(() => [
    JLPT_N1_FASTPASS_TANGO,
    JLPT_N2_FASTPASS_TANGO,
    N1ExtraWords,
    N2ExtraWords
  ].reduce((acc, current) => {
    for (const [key, value] of Object.entries(current)) {
      acc[key] = acc[key]
        ? {
            ...acc[key],
            ...value,
            words: [...acc[key].words, ...value.words]
          }
        : value;
    }

    return acc;
  }, {} as Record<string, TangoEntry>), []);

  const openPrintPage = () => {
    const printWindow = window.open(`/printable/fastpass?startId=${startId}&endId=${endId}`, "_blank");
    if (printWindow) {
      printWindow.focus();
    } else {
      alert("Unable to open print page. Please allow pop-ups for this site.");
    }
  };

  const handleStartIdChange = (id: number): void => {
    if (id > endId) {
      setEndId(id);
    }
    setStartId(id);
  };

  const handleEndIdChange = (id: number): void => {
    if (id < startId) {
      setStartId(id);
    }
    setEndId(id);
  };

  const handleImportantOnlyChange = (): void => {
    setImportantOnly(prev => !prev);
  }

  const handleRandomWordsChange = (): void => {
    setRandomWords(prev => !prev);
  }

  const checkIfItemExists = (itemsObject: Record<string, TangoEntry>, filter: string): TangoWord | null => {
    for (const entry of Object.values(itemsObject)) {
      for (const word of entry.words) {
        const reading = parseRuby(word.wordRuby)
          .map(part => part.kanji)
          .join("");

        if (reading.includes(filter) || String(word.id).includes(filter)) {
          return word;
        }
      }
    }
    return null;
  }

  const runFilter = (filter: string): boolean => {
    if (!filter) return false;

    let foundWord = checkIfItemExists(allSearchableItems, filter);

    if (foundWord) {
      setFilteredWord(foundWord);
      return true;
    }
    return false;
  };

  const availableIds = React.useMemo(() => {
    return Object.values(vocabularyList)
      .flatMap(entry => entry.words.map(word => word.id));
  }, [vocabularyList]);

  const filterByIdRange = (words: TangoWord[], startdId: number, endId: number) => {
    return words.filter(word => word.id >= startId && word.id <= endId);
  }

  const filterByIdImportance = (words: TangoWord[]) => {
    return words.filter(word => word.important);
  }

  const getRandomWords = (words: TangoWord[], count: number) => {
    const shuffled = [...words].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count).sort((a, b) => a.id - b.id);
  }

  const setUpRandomWords = (shuffledWords: TangoWord[]) => {
    const randomTango: Record<string, TangoEntry> = {};
    for (const word of shuffledWords) {
      const entryKey = Object.keys(vocabularyList).find(key =>
        vocabularyList[key].words.some(w => w.id === word.id)
      );
      if (entryKey) {
        if (!randomTango[entryKey]) {
          randomTango[entryKey] = { ...vocabularyList[entryKey], words: [] };
        }
        randomTango[entryKey].words.push(word);
      }
    }
    return randomTango;
  }

  const tangoList = React.useMemo(() => {
    if (randomWords) {
      const allWords = Object.values(vocabularyList).flatMap(entry => entry.words);
      const shuffledWords = getRandomWords(allWords, 10);
      return setUpRandomWords(shuffledWords);
    }
    const filteredTango: Record<string, TangoEntry> = {};
    let _numberOfImportantWords = 0;
    for (const [key, entry] of Object.entries(vocabularyList)) {
      const filteredWords = importantOnly ? filterByIdImportance(entry.words) : filterByIdRange(entry.words, startId, endId);
      if (filteredWords.length > 0) {
        filteredTango[key] = { ...entry, words: filteredWords };
        _numberOfImportantWords += filteredWords.length;
      }
    }
    setNumberOfImportantWords(_numberOfImportantWords);
    return filteredTango;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vocabularyList, importantOnly, randomWords, startId, endId]);

  return (
    <FastPass 
      tangoList={tangoList}
      filteredWord={filteredWord}
      openPrintPage={openPrintPage}
      startId={startId}
      endId={endId}
      importantOnly={importantOnly}
      onImportantOnlyChange={handleImportantOnlyChange}
      randomWords={randomWords}
      onRandomWordsChange={handleRandomWordsChange}
      numberOfImportantWords={numberOfImportantWords}
      onStartIdChange={handleStartIdChange}
      onEndIdChange={handleEndIdChange}
      availableIds={availableIds}
      runFilter={runFilter}
    />
  );
};

export default FastPassPage;
