export const saveUser = (user) => localStorage.setItem("user", JSON.stringify(user));
export const getUser = () => JSON.parse(localStorage.getItem("user"));

export const saveCities = (cities) => localStorage.setItem("cities", JSON.stringify(cities));
export const getCities = () => JSON.parse(localStorage.getItem("cities")) || [];
