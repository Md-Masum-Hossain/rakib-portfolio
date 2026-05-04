import * as yup from 'yup';

export const contactSchema = yup.object({
  name: yup.string().trim().required('Your name is required.').min(2, 'Name should be at least 2 characters.'),
  email: yup.string().trim().required('Email is required.').email('Enter a valid email address.'),
  subject: yup.string().trim().required('Subject is required.').min(3, 'Subject should be at least 3 characters.'),
  message: yup
    .string()
    .trim()
    .required('Message is required.')
    .min(20, 'Message should be at least 20 characters long.'),
});