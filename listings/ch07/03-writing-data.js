import { updateRecord } from 'lightning/uiRecordApi';
 
async handleSave() {
    try {
        await updateRecord({ fields: { Id: this.recordId,
                                       Industry: 'Finance' } });
        // saved — LDS refreshes every component showing this record
    } catch (error) {
        console.error(error);   // you'll toast this in Chapter 9
    }
}
