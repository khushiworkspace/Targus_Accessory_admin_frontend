import { useState, useCallback } from "react";
import { toast } from "react-toastify";


// Define the hook function with three parameters
export const use2Fa = ( makeRequest:Function, askConfirmation:boolean = true, after2fa?:Function ) => {
    // Define three states using the useState hook
    const [twofaToUpdate, set2faToUpdate] = useState({});
    const [show2faPrompt, set2faShowPrompt] = useState<boolean>(false);
    const [twofaloading, set2faLoading] = useState<boolean>(false);
    // Define the onDelete function, which is called when the user clicks the delete button
    const on2fa = useCallback((userObject: any) => {
        // Set the recordIdToDelete state to the ID of the record to be deleted
        set2faToUpdate(userObject);
        // If askConfirmation is false, call the deleteRecord function directly
        if (!askConfirmation) {
                
        } else {
            // Otherwise, set the showPrompt state to true to show the confirmation dialog
            set2faShowPrompt(true);
        }
    },[askConfirmation])

    // Define the deleteRecord function using the useCallback hook to memoize the function
    const Change2fa = useCallback( async () => {

        // Initialize a flag to indicate whether the delete operation was successful
        let isSuccessful = false
        let response : any ={};
        try {
            // Set the loading state to true to indicate that the delete operation is in progress
            set2faLoading(true);
        
            // Define the payload object with the ID of the record to be deleted
            const payload = twofaToUpdate
            // Call the makeRequest function with the payload object to delete the record
            response = await makeRequest(payload);
            // If the server returns a successful response status, set the isSuccessful flag to true
            if (response?.data?.status) {
                isSuccessful = true
            }
          }
        catch (error) {
            toast.error("Network error")
        }
        finally  {
            // Set the loading state to false to indicate that the delete operation has completed
            set2faLoading(false);
            // Reset the recordIdToDelete state to an empty string
            set2faToUpdate({});
            set2faShowPrompt(false);
            // Call the afterDelete callback function with the isSuccessful flag as an argument
            // (if the afterDelete function is provided as a parameter)
            if(typeof makeRequest === 'function') {
            after2fa && after2fa(isSuccessful, response);
            }
        }
    }, [after2fa,twofaToUpdate,makeRequest])

    // Define the onCancel function, which is called when the user clicks the cancel button
       const on2faCancel = useCallback(() => {
        // Reset the recordIdToDelete state to an empty string
        set2faToUpdate({});
        // Set the showPrompt state to false to hide the confirmation dialog
        set2faShowPrompt(false);
    },[])

    // Return an object containing the onDelete, showPrompt, loading, deleteRecord, and onCancel functions
    return { on2fa, show2faPrompt, twofaloading, twofaToUpdate, on2faCancel,Change2fa };
}
