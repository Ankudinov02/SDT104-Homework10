class Hobby {
    constructor(name, isIndoor, weeklyHours) {
        this.name = name;
        this.isIndoor = isIndoor;
        this.weeklyHours = weeklyHours;
    }

    describe() {
        const locationType = this.isIndoor ? "indoor" : "outdoor";
        console.log(`My hobby is ${this.name}. It's an ${locationType} activity, and I spend ${this.weeklyHours} hours a week on it.`);
    }
}
const coding = new Hobby("Programing", true, 20);
const cycling = new Hobby("Cinema", false, 3);

coding.describe();
cycling.describe();