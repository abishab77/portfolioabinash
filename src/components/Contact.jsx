import { Envelope, LinkedinLogo, GithubLogo } from '@phosphor-icons/react';
import { useState } from 'react';
import { content } from '../data/content';

const Contact = () => {
    const { title, desc, email, linkedin, github } = content.contact;
    const [status, setStatus] = useState({ text: '', type: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({
        name: '',
        email: '',
        message: ''
    });

    const validateField = (name, value) => {
        let error = '';

        switch (name) {
            case 'name':
                if (value.trim().length < 2) {
                    error = 'Name must be at least 2 characters';
                } else if (value.trim().length > 50) {
                    error = 'Name must be less than 50 characters';
                } else if (!/^[a-zA-Z\s]+$/.test(value)) {
                    error = 'Name can only contain letters and spaces';
                }
                break;

            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    error = 'Please enter a valid email address';
                }
                break;

            case 'message':
                if (value.trim().length < 10) {
                    error = 'Message must be at least 10 characters';
                } else if (value.trim().length > 500) {
                    error = 'Message must be less than 500 characters';
                }
                break;

            default:
                break;
        }

        setErrors(prev => ({ ...prev, [name]: error }));
        return error === '';
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        validateField(name, value);
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        validateField(name, value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus({ text: '', type: '' });

        // Validate all fields before submission
        const formData = new FormData(e.target);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');

        const isNameValid = validateField('name', name);
        const isEmailValid = validateField('email', email);
        const isMessageValid = validateField('message', message);

        if (!isNameValid || !isEmailValid || !isMessageValid) {
            setStatus({ text: 'Please fix the errors before submitting', type: 'error' });
            setIsSubmitting(false);
            return;
        }

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                setStatus({ text: 'Message sent successfully! I\'ll get back to you soon.', type: 'success' });
                e.target.reset();
                setErrors({ name: '', email: '', message: '' }); // Clear errors
            } else {
                setStatus({ text: 'Failed to send message. Please try again.', type: 'error' });
            }
        } catch (error) {
            setStatus({ text: 'Network error. Please check your connection.', type: 'error' });
        }

        setIsSubmitting(false);

        // Clear status after 5 seconds
        setTimeout(() => {
            setStatus({ text: '', type: '' });
        }, 5000);
    };

    return (
        <section id="contact" className="contact section bg-alt">
            <div className="container contact-container fade-in-section animate-in">
                <div className="contact-info">
                    <h2 className="section-title">{title}</h2>
                    <p>{desc}</p>
                    <div className="contact-links">
                        <a href={`mailto:${email}`} className="contact-link-item">
                            <Envelope weight="duotone" size={24} />
                            <span>{email}</span>
                        </a>
                        <a href={linkedin} target="_blank" rel="noreferrer" className="contact-link-item">
                            <LinkedinLogo weight="duotone" size={24} />
                            <span>Abinash S</span>
                        </a>
                        <a href={github} target="_blank" rel="noreferrer" className="contact-link-item">
                            <GithubLogo weight="duotone" size={24} />
                            <span>abishab77</span>
                        </a>
                    </div>
                </div>

                <form className="contact-form" id="contactForm" onSubmit={handleSubmit}>
                    {/* Web3Forms Access Key */}
                    <input type="hidden" name="access_key" value="26317846-da8e-4908-afaa-c9d7efc0c7b8" />

                    {/* Honeypot Spam Protection */}
                    <input type="checkbox" name="botcheck" style={{ display: 'none' }} />

                    <div className="form-group">
                        <label htmlFor="name">Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            minLength="2"
                            maxLength="50"
                            placeholder="Rahul Kumar"
                            onChange={handleInputChange}
                            onBlur={handleBlur}
                            className={errors.name ? 'input-error' : ''}
                        />
                        {errors.name && <span className="error-message">{errors.name}</span>}
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            placeholder="rahul@gmail.com"
                            onChange={handleInputChange}
                            onBlur={handleBlur}
                            className={errors.email ? 'input-error' : ''}
                        />
                        {errors.email && <span className="error-message">{errors.email}</span>}
                    </div>
                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            rows="5"
                            required
                            minLength="10"
                            maxLength="500"
                            placeholder="Hello, I'd like to talk about..."
                            onChange={handleInputChange}
                            onBlur={handleBlur}
                            className={errors.message ? 'input-error' : ''}
                        ></textarea>
                        {errors.message && <span className="error-message">{errors.message}</span>}
                    </div>
                    <button type="submit" className="btn btn-primary btn-block" disabled={isSubmitting}>
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                    {status.text && (
                        <div id="formStatus" className={`form-status ${status.type}`}>
                            {status.text}
                        </div>
                    )}
                </form>
            </div>
        </section>
    );
};

export default Contact;
