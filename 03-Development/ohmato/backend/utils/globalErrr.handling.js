

export const globalErrorHandling = (err, req, res, next) => {
    req.log.error(
        {
            err,
            method: req.method,
            url: req.originalUrl,
        },
        "Unhandled request error"
    );

    if (res.headersSent) {
        return next(err);
    }

    const errorStatus = err.status ?? err.statusCode;
    const status =
        Number.isInteger(errorStatus) &&
            errorStatus >= 400 &&
            errorStatus < 500
            ? errorStatus
            : 500;

    return res.status(status).json({
        success: false,
        message: status === 500
            ? "Internal server error"
            : "Invalid request",
    });
}