class ApiError{
    constructor(
        statusCode,
        message="Some error occured",
        errors=[],
        stack=""
    ){
        this.statusCode=statusCode,
        this.message=message,
        this.errors=errors,
        this.stack=stack
    }
}

export default ApiError