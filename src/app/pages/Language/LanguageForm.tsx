import clsx from 'clsx';


export type TLanguage = {
    languageCode: string;
    languageName: string;
    languageNativeName: string;
}

type TLanguageFormProp = {
    errors: any;
    isSubmitting: boolean;
    touched: any;
    getFieldProps: Function;
}



const LanguageForm = ({ errors,isSubmitting, touched, getFieldProps }: TLanguageFormProp) => {

    return (
        <>
            <div className='mb-3'>
                <label htmlFor="name" className='form-label fs-6 fw-bolder text-dark required'>Language Code </label>
                <input
                    type="text"
                    id="languageCode"
                    placeholder='Language Code'
                    disabled={isSubmitting}
                    {...getFieldProps('languageCode')}
                    className={clsx(
                        'form-control bg-transparent',
                        { 'is-invalid': touched.languageCode && errors.languageCode },
                        {
                            'is-valid': touched.languageCode && !errors.languageCode,
                        }
                    )}
                />
                {errors.languageCode && touched.languageCode && (
                    <div className='text-danger'>{errors.languageCode}</div>
                )}
            </div>

            <div className='mb-3'>
                <label htmlFor="name" className='form-label fs-6 fw-bolder text-dark required'>Language Name </label>
                <input
                    type="text"
                    id="languageName"
                    placeholder='Language Name'
                    disabled={isSubmitting}
                    {...getFieldProps('languageName')}
                    className={clsx(
                        'form-control bg-transparent',
                        { 'is-invalid': touched.languageName && errors.languageName },
                        {
                            'is-valid': touched.languageName && !errors.languageName,
                        }
                    )}
                />
                {errors.languageName && touched.languageName && (
                    <div className='text-danger'>{errors.languageName}</div>
                )}
            </div>
            <div className='mb-3'>
                <label htmlFor="name" className='form-label fs-6 fw-bolder text-dark required'>Language Native Name </label>
                <input
                    type="text"
                    id="languageNativeName"
                    placeholder='Language Native Name'
                    disabled={isSubmitting}
                    {...getFieldProps('languageNativeName')}
                    className={clsx(
                        'form-control bg-transparent',
                        { 'is-invalid': touched.languageNativeName && errors.languageNativeName },
                        {
                            'is-valid': touched.languageNativeName && !errors.languageNativeName,
                        }
                    )}
                />
                {errors.languageNativeName && touched.languageNativeName && (
                    <div className='text-danger'>{errors.languageNativeName}</div>
                )}
            </div>
        </>


    )
}

export default LanguageForm