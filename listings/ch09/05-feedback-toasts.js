handleError(event) {
    this.dispatchEvent(new ShowToastEvent({
        title: 'Save failed',
        message: event.detail.message,
        variant: 'error'
    }));
}
