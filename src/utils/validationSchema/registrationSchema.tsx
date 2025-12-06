import * as Yup from 'yup'




export const registrationSchema = Yup.object().shape({
    firstname: Yup.string()
      .min(3, 'Minimum 3 symbols.')
      .max(50, 'Maximum 50 symbols.')
      .required('First name is required.'),
    email: Yup.string()
      .email('Wrong email format.')
      .min(3, 'Minimum 3 symbols.')
      .max(50, 'Maximum 50 symbols.')
      .required('Email is required.'),
    lastname: Yup.string()
      .min(3, 'Minimum 3 symbols.')
      .max(50, 'Maximum 50 symbols.')
      .required('Last name is required.'),
    password: Yup.string()
      .min(3, 'Minimum 3 symbols.')
      .max(50, 'Maximum 50 symbols.')
      .required('Password is required.'),
    changepassword: Yup.string()
      .required('Confirm password is required.')
      .when('password', {
        is: (val: string) => (val && val.length > 0 ? true : false),
        then: Yup.string().oneOf([Yup.ref('password')], "Password and Confirm Password didn't match."),
      }),
    acceptTerms: Yup.bool().required('You must accept the terms and conditions.'),
  })