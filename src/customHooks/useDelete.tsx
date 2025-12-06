import axios from 'axios';
import { useCallback, useState } from 'react'
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const useDelete = (url: string, deleteCallback: Function) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const onConfirm = useCallback(() => {
    const removeUser = async () => {
      let success = false;
      setOpen(false);
      setLoading(true);
      try {
        // const res = await axios.delete(url);
        toast.success('Item deleted successfully.');
        success = true;
      } catch (error) {
        toast.error('something went wrong');
      }
      typeof deleteCallback === "function" && deleteCallback(success)
      setLoading(false);
    }
    removeUser();
  }, [deleteCallback,url])

  return {
    showModal: open,
    setModal: setOpen,
    loading: loading,
    onConfirm: onConfirm,
    onCancel: () => setOpen(false),
  }

}

export default useDelete