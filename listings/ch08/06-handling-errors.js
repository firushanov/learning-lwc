// one readable message from any Apex/LDS error shape
function reduceErrors(error) {
    if (Array.isArray(error.body)) {
        return error.body.map(e => e.message).join(', ');
    }
    return error.body?.message ?? error.message ?? 'Unknown error';
}
