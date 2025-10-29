import { Grade } from "./Grade.js";

export class FinalGrade extends Grade {
    constructor(subject, value, isExam, isFinal = false) {
        super(subject, value, isExam);
        this.isFinal = isFinal; 
    }

    get final() {
        return this.isFinal;
    }

    set final(status) {
        this.isFinal = status;
    }

    show() {
        super.show();
        console.log(`Итоговая: ${this.isFinal}`);
    }

    static clone(grade) {
        return new FinalGrade(grade.subject, grade.value, grade.isExam, grade.isFinal);
    }

    delete() {
        super.delete();
        this.isFinal = null;
    }
}
