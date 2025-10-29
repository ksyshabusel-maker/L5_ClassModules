import { FinalGrade } from './FinalGrade.js';

const grades = [
    new FinalGrade("Математика", 9, true, true),
    new FinalGrade("Английский", 7, false, false)
];

grades.forEach(g => g.show());
