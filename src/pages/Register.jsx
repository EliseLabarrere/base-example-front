import React, { useState } from 'react';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import { Link, useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import axiosInstance from "../helpers/AxiosInstance.jsx";
import { useTranslation } from 'react-i18next';
import { WEBSITE_NAME } from './config';

function Register() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { t } = useTranslation();

    return (
        <main className="connexion">
            <section className='big-logo'>
                <Link to={'/'}>
                    <img className="top-bar__logo" src="/src/assets/logo-white.svg" alt={`Logo ${WEBSITE_NAME}`} />
                    <p className='link link--white'>{t('common.slogan')}</p>
                </Link>
            </section>
            <section className="conn">
                <h1>{t('register.title')}</h1>
                <Formik initialValues={{
                    firstname: '',
                    lastname: '',
                    email: '',
                    password: '',
                    confirmPassword: ''
                }}
                    validationSchema={Yup.object({
                        firstname: Yup.string().required(t('register.error.firstnameRequired')),
                        lastname: Yup.string().required(t('register.error.lastnameRequired')),
                        email: Yup.string().email(t('register.error.invalidEmail')).required(t('register.error.emailRequired')),
                        password: Yup.string()
                            .min(8, 'Must be 8 characters or more')
                            .matches(/[A-Z]/, 'Must contain at least one uppercase letter')
                            .matches(/[a-z]/, 'Must contain at least one lowercase letter')
                            .matches(/[0-9]/, 'Must contain at least one number')
                            .required(t('register.error.passwordRequired')),
                        confirmPassword: Yup.string()
                            .oneOf([Yup.ref('password'), null], 'Passwords must match')
                            .required('Required'),
                    })}
                    onSubmit={async (values) => {
                        const fetchData = async () => {
                            try {
                                const response = await axiosInstance.post('/api/auth/register', values);
                                toast.success(t('register.success'));
                                navigate('/login');
                            } catch (err) {
                                toast.error(t('register.error.failed'));
                                setError('Error fetching data: ' + err.message);
                            } finally {
                                setLoading(false);
                            }
                        };
                        fetchData();
                    }}
                >

                    <Form className='form'>
                        <div className='label-field'>
                            <label htmlFor="firstname">{t('common.field.firstname')}:</label>
                            <Field type="firstname" name="firstname" placeholder="John" />
                            <ErrorMessage className='error-msg' name="firstname" component="div" />
                        </div>
                        <div className='label-field'>
                            <label htmlFor="lastname">{t('common.field.lastname')}:</label>
                            <Field type="lastname" name="lastname" placeholder="Doe" />
                            <ErrorMessage className='error-msg' name="lastname" component="div" />
                        </div>
                        <div className='label-field'>
                            <label htmlFor="email">{t('common.field.email')}:</label>
                            <Field type="email" name="email" placeholder="john.doe@outlook.fr" />
                            <ErrorMessage className='error-msg' name="email" component="div" />
                        </div>
                        <div className='label-field'>
                            <label htmlFor="password">{t('common.field.password')}:</label>
                            <Field type="password" name="password" placeholder="••••••••" />
                            <ErrorMessage className='error-msg' name="password" component="div" />
                        </div>
                        <div className='label-field'>
                            <label htmlFor="confirmPassword">{t('Conn-Field-PasswordConfirm')}:</label>
                            <Field type="password" name="confirmPassword" placeholder="••••••••" />
                            <ErrorMessage className='error-msg' name="confirmPassword" component="div" />
                        </div>
                        <button type="submit" className='btn btn--primary-green btn--form'>
                            {t('common.button.submit')}
                        </button>
                    </Form>
                </Formik>
                <Link to={'/login'} className={`link`}>{t('common.link.alreadyRegistered')}</Link>
            </section>
        </main>
    )
}

export default Register;