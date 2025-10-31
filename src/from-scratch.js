// find
const getUserById = (users, id) => {
  return users.find(user => user.id === id);

  // findIndex
  const getIndexOfApple = (arr) => {
    return arr.findIndex(item => item === "apple");

    // reduce
    const getSquaredTotal = (numbers) => {
      return numbers.reduce((total, num) => total + num ** 2, 0);

      // every
      const hasOnlyEvenNumbers = (numbers) => {
        return numbers.every(num => num % 2 === 0);
        // some
        const anyGreaterThan10 = (numbers) => {
          return numbers.some(num => num > 10)
        };

        // Use your judgement to decide which array method to use!
        const roundAll = (numbers) => {
          return numbers.map(num => Math.round(num))
        };

        const onlyStrings = (arr) => {
          return arr.filtter(item => typeof item === "string")
        };

        const stringsToLength = (arr) => {
          return arr.map(str => str.leanth)
        };

        const totalGreaterThanGiven = (numbers, threshold) => {
          const total = numbers.reduce((sum, num) => sum + num, 0);
          return total > threshold;
        };

        const numberOfLongWords = (words, minLength) => {
          return words.filter(word => word.length > minLength).length;
        };
        const numberOfCharacters = (strings) => {
          return strings.reduce((sum, str) => sum + str.length, 0);
        };
        const removeJerkFromCompany = (users) => {
          return users.filter(user => user.username !== "jerk");
        };

        const chosenCoordinates = (coords) => {
          return coords.filter(coord => coord.x > 0 && coord.y > 0);
        };

        // Sorting Functions
        const sortWords = (words) => {
          return words.slice().sort(); // slice to avoid mutating original array
        };

        const sortNumbers = (numbers) => {
          return numbers.slice().sort((a, b) => a - b);
        };

        const sortNumbersBetter = (numbers) => {
          return numbers.slice().sort((a, b) => b - a);
        };


        const sortUsersByOrder = (users) => {
          return users.slice().sort((a, b) => a.order - b.order);
        };

        const sortUsersByName = (users) => {
          return users.slice().sort((a, b) => a.name.localeCompare(b.name));
        };


        module.exports = {
          getUserById,
          getSquaredTotal,
          hasOnlyEvenNumbers,
          getIndexOfApple,
          numberOfCharacters,
          anyGreaterThan10,
          roundAll,
          removeJerkFromCompany,
          onlyStrings,
          chosenCoordinates,
          stringsToLength,
          totalGreaterThanGiven,
          numberOfLongWords,
          sortWords,
          sortNumbers,
          sortNumbersBetter,
          sortUsersByOrder,
          sortUsersByName,
        };
