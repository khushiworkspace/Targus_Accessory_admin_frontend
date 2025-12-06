import * as Yup from 'yup'


export const languageValidationSchema = Yup.object({
    languageName: Yup.string().required('Language name is required.'),
    languageCode: Yup.string().required('Language code is required.'),
    languageNativeName: Yup.string().required('Language native name is required.'),
});