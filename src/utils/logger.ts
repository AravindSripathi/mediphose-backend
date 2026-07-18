class logger {
    info(message: string) {
        console.log(`INFO: ${message} - ${new Date().toISOString()}`);
    }

    warn(mesasge: string) {
        console.warn(`WARN: ${mesasge} - ${new Date().toISOString()}`);
    }

    error(message: string, error?: unknown) {
        console.error(`ERROR: ${message} - ${new Date().toISOString()}`, error);
    }
}

export default new logger();