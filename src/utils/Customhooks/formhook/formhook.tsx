import { useState, useCallback } from "react";
import { TConfig } from "../../../types/Forms";
import EmptyState from "../../../components/EmptyState";

const useFormHookConfig = (url: string) => {
  const [fields, setFields] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("");
  const [error, setError] = useState(false);
  const [mounted, setMounted] = useState(false);

  const Formconfig: TConfig = {
    url: url,
    fields: fields,
    loading: loading,
    loadingMessage: loadingMessage,
    error: error, //Error state
    errorComponent: (
      <EmptyState //Error Component when Error
        title="Sorry"
        message="Its Not You Its Us"
        buttonTitle="Retry"
        image="/media/misc/bug-Fixing.svg"
        onclick={() => {
          window.location.reload();
        }}
      />
    ),
    mounted: mounted, //Mounted Flag controls whether to use table skeleton or normal loader
    handleGet: async (url: string) => {
      //Get data from the backend/store via Get
      try {
        const response = await fetch(`${url}`);
        const { data } = await response.json();
        setTimeout(() => {
          setFields(data);
          setLoading(false);

          setMounted(true);
        }, 1000);
      } catch (error) {
        setError(true);
      }
    },

    handleEdit: async (url: string, idToEdit: number) => {
      // Edit data of the backend/store via PUT
      setLoading(true);
      setLoadingMessage("Editing...");
      const payload = { id: idToEdit };
      try {
        const response = await fetch(`${url}`, {
          method: "PUT",
          body: JSON.stringify({ ...payload }),
        });
        const { data } = await response.json();
        setTimeout(() => {
          setFields(data);
          setLoading(false);
        }, 1000);
      } catch (error) {
        setError(true);
      } finally {
      }
    },
  };

  return { Formconfig };
};

export default useFormHookConfig;
