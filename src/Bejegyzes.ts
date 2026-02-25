class InputError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "InputError";
        Object.setPrototypeOf(this, InputError.prototype);
    }
}

export default class Bejegyzes {
    title: string;
    content: string;
    color: string;

    constructor(title: string, content: string, color: string) {
        if (!title || title.trim() === "") throw new InputError("A title nem lehet üres!");
        if (!content || content.trim() === "") throw new InputError("A content nem lehet üres!");

        if (color.length !== 7 || !color.startsWith("#")) {
            throw new InputError("A color 7 karakter hosszú legyen és #-tel kezdődjön!");
        }

        this.title = title;
        this.content = content;
        this.color = color;
    }
}
