
import { ErrorMessage, Form, Field, Formik } from 'formik';
import * as Yup from 'yup';
import React from 'react'

// type TFormViewProps = {
//   form: {}
// }

interface FormValues {
    name: string;
    email: string;
    password: string;
}

const initialValues: FormValues = {
    name: '',
    email: '',
    password: '',
};

const onSubmit = (values: FormValues) => {
  
};

const validationSchema = Yup.object({
    name: Yup.string().required('Required'),
    email: Yup.string()
        .email('Invalid email address')
        .required('Required'),
    password: Yup.string()
        .min(8, 'Password must be at least 8 characters')
        .required('Required'),
    colors: Yup.string().oneOf(['red', 'green', 'blue'], 'Invalid option').required('Option is required'),
});

const FormView = () => {
    return (
        <Formik
            initialValues={initialValues}
            onSubmit={onSubmit}
            validationSchema={validationSchema}
        >
            {({ isSubmitting }) => (
                <Form>
                    <div className='mb-3'>
                        <label htmlFor="name">Name</label>
                        <Field type="text" id="name" className="form-control form-control-solid" name="name" />
                        <ErrorMessage name="name" >{msg => <span className='text-danger'>{msg}</span>}</ErrorMessage>
                    </div>

                    <div className='mb-3'>
                        <label htmlFor="email">Email</label>
                        <Field type="email" id="email" className="form-control form-control-solid" name="email" />
                        <ErrorMessage name="email" >{msg => <span className='text-danger'>{msg}</span>}</ErrorMessage>
                    </div>

                    <div className='mb-3'>
                        <label htmlFor="password">Password</label>
                        <Field type="password" id="password" className="form-control form-control-solid" name="password" />
                        <ErrorMessage name="password" >{msg => <span className='text-danger'>{msg}</span>}</ErrorMessage>
                    </div>

                    <div className='mb-3'>
                        <Field name="colors" as="select" className="form-select form-select-white">
                            <option value="">select a color</option>
                            <option value="red">Red</option>
                            <option value="green">Green</option>
                            <option value="blue">Blue</option>
                        </Field>
                        <ErrorMessage name="colors" >{msg => <span className='text-danger'>{msg}</span>}</ErrorMessage>
                    </div>

                    <button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Submitting...' : 'Submit'}
                    </button>
                </Form>
            )}
        </Formik>
    )
}

export default FormView