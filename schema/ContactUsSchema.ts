import * as Yup from 'yup';

const validationSchema = Yup.object().shape({
  fullName: Yup.string().required('Full Name is required'),
  email: Yup.string().email('Invalid email address').required('Email is required'),
  phone: Yup.string()
    .required('Phone is required'),
    //.matches(/^\d{10}$/, 'Phone must be exactly 10 digits'),
  //address: Yup.string().required('Address is required'),
  //suburp: Yup.string().required('Suburb is required'),
  //postCode: Yup.string().required('Post Code is required'),
  country: Yup.string().required('Country is required'),
  state: Yup.string().required('State is required'),
  message: Yup.string().required('Message is required'),
  securityCode: Yup.string().required('Security Code is required'),
  newsletter: Yup.boolean(),
});

export default validationSchema;
