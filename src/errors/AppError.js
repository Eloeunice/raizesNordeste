export class AppError extends Error {
    constructor(statusCode,error,message,details = []) {
        super(message)
        this.statusCode = statusCode;
        this.error = error
        this.code = code;
        this.details = details;        
    }
}