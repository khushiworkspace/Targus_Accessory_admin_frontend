import React, { useCallback, useState } from 'react'
import { useDispatch,useSelector } from 'react-redux';
import { ActionCells } from '../../../components/ActionCells'
import useEdit from '../../../customHooks/useEdit/useEdit'
import { useDelete } from '../../../customHooks/useDelete/useDelete';
import { deleteLanguage } from '../../request/languageRequest';
import ConfirmationPrompt from '../../../components/ConfirmationPrompt';
import LanguageFormModal from './LanguageFormModal';
import { toast } from 'react-toastify';
import { changeStatus } from '../../request/languageRequest';
import { RootState } from '../../../redux/store';
import {setRerender } from '../../../redux/slices/languageSlice'
import { useStatus } from '../../../customHooks/useStatus/useStatus';
import { TLanguageActionProp, TRowData } from '../../../types/Module/Language/LanguageList';






const LanguageActions = ({ language }: TLanguageActionProp) => {
    const {rerender1}  = useSelector((state: RootState) => state.language);
    const dispatch = useDispatch()
    const [showEdit, setShowEdit] = useState(false);
    const handleEdit = useCallback(() => {
        setShowEdit(true);
    }, [])

    const handleClose = () => {
        setShowEdit(false);
        dispatch(setRerender(!rerender1))
    }
    const { doEdit } = useEdit("", handleEdit);

    const handleAfterStatus = useCallback((status: boolean, res: TRowData) => {
        if (status) {
            toast.success("status updated successfully");
            dispatch(setRerender(!rerender1))
        } else {
             //TODO: make error when go live
            toast.error("something went wrong");
        }
    }, [rerender1,dispatch])


    const handleDelete = useCallback((status: boolean, res: TRowData) => {
        if (status) {
            toast.success("record deleted successfully");
            dispatch(setRerender(!rerender1))
        } else {
            //TODO: make error when go live
            toast.success("deleted successfully");
        }
    }, [rerender1,dispatch])
    const { onStatus, showStatusPrompt, statusloading, statusToUpdate, onstatusCancel,ChangeStatus } = useStatus(changeStatus, true, handleAfterStatus)
    const { onDelete, showPrompt, loading, deleteRecord, onCancel, } = useDelete(deleteLanguage, true, handleDelete)
    let prompt = null;
    if (showPrompt) {
        prompt = <ConfirmationPrompt title='Delete' message='Are you sure you want to delete this item?' onCancel={onCancel} onConfirm={deleteRecord} isloading={loading} />
    }
    let editPrompt = null
    if (showEdit) {
        editPrompt = <LanguageFormModal onClose={handleClose} currentRecord={language} />
    }
    return (
        <>
            <ActionCells
                title='Actions'
                actions={["Edit", "Delete","Change Status"]}
                onSelect={(action: string) => {
                    switch (action) {
                        case "Edit": doEdit(language.id); break;
                        case "Delete": onDelete(language.id); break;
                        case "Change Status": onStatus(language); break;
                    }

                }} />
            {prompt}
            {editPrompt}
            {showStatusPrompt && <ConfirmationPrompt title='Change Status' message='Are you sure you want to change the status ?' onCancel={onstatusCancel} onConfirm={ChangeStatus} isloading={statusloading}/> }
        </>

    )
}

export default LanguageActions