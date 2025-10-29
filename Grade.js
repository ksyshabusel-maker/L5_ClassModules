export class Grade {
    #subject; 
    #value;
    #isExam;

    constructor(subject = "Не указан", value = 0, isExam = false) {
        this.#subject = subject;
        this.#value = value;
        this.#isExam = isExam;
    }

    get subject() {
        return this.#subject;
    }

    set subject(newSubject) {
        this.#subject = newSubject;
    }

    get value() {
        return this.#value;
    }

    set value(newValue) {
        this.#value = newValue;
    }

    get isExam() {
        return this.#isExam;
    }

    set isExam(status) {
        this.#isExam = status;
    }

    #makeExam() {
        this.#isExam = true;
    }

    show() {
        console.log(`Предмет: ${this.#subject}, Оценка: ${this.#value}, Экзамен: ${this.#isExam}`);
    }

    delete() {
        this.#subject = null;
        this.#value = null;
        this.#isExam = null;
        console.log("Экземпляр удалён");
    }

    copy() {
        return this; 
    }

    static clone(grade) {
        return new Grade(grade.subject, grade.value, grade.isExam); 
    }
}
