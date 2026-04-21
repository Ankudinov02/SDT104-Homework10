const favoriteHobby = {
    name: "Crusader Kings 3",
    isIndoor: true,
    weeklyHours: 10,
    tools: ["computer", "mouse", "keyboard"],

    getHobbySummary() {
        return `Hobby: ${this.name}, take ${this.weeklyHours} hr per week.`;
    }
};
console.log(`I enjoy ${favoriteHobby.name}. It's an indoor hobby: ${favoriteHobby.isIndoor}. I spend about ${favoriteHobby.weeklyHours} hours per week using tools like: ${favoriteHobby.tools.join(", ")}.`);
console.log(favoriteHobby.getHobbySummary());