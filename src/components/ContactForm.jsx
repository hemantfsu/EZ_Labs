import { useState, useEffect } from 'react';

const ContactForm = () => {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  // UI state
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' or 'error'
  const [focusedField, setFocusedField] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Validate email format
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Validate phone number format
  const isValidPhone = (phone) => {
    // Remove all non-numeric characters for validation
    const cleaned = phone.replace(/\D/g, '');
    
    // Check if phone number has 10 digits (for standard formats)
    // Also accept international formats with country codes (8-15 digits)
    if (cleaned.length < 10) {
      return { valid: false, message: 'Phone number must be at least 10 digits' };
    }
    
    if (cleaned.length > 15) {
      return { valid: false, message: 'Phone number is too long' };
    }

    // Additional check: must start with a digit
    if (!/^[0-9]/.test(phone.trim())) {
      return { valid: false, message: 'Phone number must start with a digit' };
    }

    return { valid: true };
  };

  // Validate name (at least 2 characters, only letters and spaces)
  const isValidName = (name) => {
    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      return { valid: false, message: 'Name must be at least 2 characters' };
    }
    if (!/^[a-zA-Z\s]+$/.test(trimmedName)) {
      return { valid: false, message: 'Name can only contain letters and spaces' };
    }
    return { valid: true };
  };

  // Validate message (minimum length)
  const isValidMessage = (message) => {
    const trimmedMessage = message.trim();
    if (trimmedMessage.length < 10) {
      return { valid: false, message: 'Message must be at least 10 characters' };
    }
    if (trimmedMessage.length > 1000) {
      return { valid: false, message: 'Message is too long (max 1000 characters)' };
    }
    return { valid: true };
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    // Validate name
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else {
      const nameValidation = isValidName(formData.name);
      if (!nameValidation.valid) {
        newErrors.name = nameValidation.message;
      }
    }

    // Validate email
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address (e.g., john@example.com)';
    }

    // Validate phone with comprehensive checks
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else {
      const phoneValidation = isValidPhone(formData.phone);
      if (!phoneValidation.valid) {
        newErrors.phone = phoneValidation.message;
      }
    }

    // Validate message
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else {
      const messageValidation = isValidMessage(formData.message);
      if (!messageValidation.valid) {
        newErrors.message = messageValidation.message;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form before submission
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Make API call
      const response = await fetch('https://vernanbackend.ezlab.in/api/contact-us/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const responseData = await response.json();
        
        // Log submission details to console for checking
        console.log('✅ FORM SUBMITTED SUCCESSFULLY!');
        console.log('═══════════════════════════════════════');
        console.log('📝 Submitted Data:');
        console.log('   Name:', formData.name);
        console.log('   Email:', formData.email);
        console.log('   Phone:', formData.phone);
        console.log('   Message:', formData.message);
        console.log('═══════════════════════════════════════');
        console.log('🎯 Server Response:', responseData);
        console.log('⏰ Timestamp:', new Date().toLocaleString());
        console.log('═══════════════════════════════════════\n');
        
        // Success! Show success message
        setSubmitStatus('success');
        setShowConfetti(true);
        
        // Reset form after successful submission
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: ''
        });

        // Clear success message and confetti after 5 seconds
        setTimeout(() => {
          setSubmitStatus(null);
          setShowConfetti(false);
        }, 5000);
      } else {
        // Handle error response
        const errorData = await response.json().catch(() => ({}));
        console.error('❌ FORM SUBMISSION FAILED');
        console.error('Status:', response.status, response.statusText);
        console.error('Error Details:', errorData);
        setSubmitStatus('error');
      }
    } catch (error) {
      // Handle network errors
      console.error('❌ NETWORK ERROR:', error);
      console.error('Failed to submit form. Please check your connection.');
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative section-padding bg-gradient-to-br from-gray-50 to-blue-50 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      {/* Confetti effect on success */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-10px',
                backgroundColor: ['#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b'][Math.floor(Math.random() * 5)],
                animationDelay: `${Math.random() * 0.5}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      )}

      <div className="relative container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left side - Contact Info */}
          <div className="space-y-8">
            <div>
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">
                Get In Touch
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
                Let's Build Something Amazing Together
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Have a project in mind? We'd love to hear from you. 
                Send us a message and we'll respond as soon as possible.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                  <p className="text-gray-600">contact@ezlabs.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Phone</h4>
                  <p className="text-gray-600">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Office</h4>
                  <p className="text-gray-600">123 Innovation Street, Tech City, TC 12345</p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                {['twitter', 'linkedin', 'github', 'instagram'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-10 h-10 bg-white border-2 border-gray-200 rounded-lg flex items-center justify-center
                             text-gray-600 hover:border-blue-600 hover:text-blue-600 transition-all duration-300
                             hover:shadow-lg hover:-translate-y-1"
                  >
                    <span className="sr-only">{social}</span>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10s10-4.477 10-10c0-5.523-4.477-10-10-10z" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right side - Contact Form with Glass Effect */}
          <div className="relative bg-white/80 backdrop-blur-lg p-8 md:p-10 rounded-2xl shadow-2xl border border-white/50">
            {/* Decorative gradient border */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300 blur -z-10"></div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field with Focus Animation */}
              <div className="relative">
                <label 
                  htmlFor="name" 
                  className={`block text-sm font-semibold mb-2 transition-colors duration-300 ${
                    focusedField === 'name' ? 'text-blue-600' : 'text-gray-700'
                  }`}
                >
                  Your Name *
                  {focusedField === 'name' && (
                    <span className="inline-block ml-2 text-blue-500 animate-pulse">✍️</span>
                  )}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  className={`input-field transform transition-all duration-300 ${
                    focusedField === 'name' ? 'scale-105 shadow-lg' : ''
                  } ${errors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-200 shake' : ''}`}
                  placeholder="John Doe"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600 flex items-center animate-slide-in-left">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email Field */}
              <div className="relative">
                <label 
                  htmlFor="email" 
                  className={`block text-sm font-semibold mb-2 transition-colors duration-300 ${
                    focusedField === 'email' ? 'text-blue-600' : 'text-gray-700'
                  }`}
                >
                  Email Address *
                  {focusedField === 'email' && (
                    <span className="inline-block ml-2 text-blue-500 animate-pulse">📧</span>
                  )}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className={`input-field transform transition-all duration-300 ${
                    focusedField === 'email' ? 'scale-105 shadow-lg' : ''
                  } ${errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-200 shake' : ''}`}
                  placeholder="john@example.com"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600 flex items-center animate-slide-in-left">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Phone Field */}
              <div className="relative">
                <label 
                  htmlFor="phone" 
                  className={`block text-sm font-semibold mb-2 transition-colors duration-300 ${
                    focusedField === 'phone' ? 'text-blue-600' : 'text-gray-700'
                  }`}
                >
                  Phone Number *
                  {focusedField === 'phone' && (
                    <span className="inline-block ml-2 text-blue-500 animate-pulse">📱</span>
                  )}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('phone')}
                  onBlur={() => setFocusedField(null)}
                  className={`input-field transform transition-all duration-300 ${
                    focusedField === 'phone' ? 'scale-105 shadow-lg' : ''
                  } ${errors.phone ? 'border-red-500 focus:border-red-500 focus:ring-red-200 shake' : ''}`}
                  placeholder="+1 (555) 123-4567 or 1234567890"
                />
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-600 flex items-center animate-slide-in-left">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Message Field */}
              <div className="relative">
                <label 
                  htmlFor="message" 
                  className={`block text-sm font-semibold mb-2 transition-colors duration-300 ${
                    focusedField === 'message' ? 'text-blue-600' : 'text-gray-700'
                  }`}
                >
                  Your Message *
                  {focusedField === 'message' && (
                    <span className="inline-block ml-2 text-blue-500 animate-pulse">💬</span>
                  )}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  rows="5"
                  className={`input-field resize-none transform transition-all duration-300 ${
                    focusedField === 'message' ? 'scale-105 shadow-lg' : ''
                  } ${errors.message ? 'border-red-500 focus:border-red-500 focus:ring-red-200 shake' : ''}`}
                  placeholder="Tell us about your project..."
                ></textarea>
                {errors.message && (
                  <p className="mt-1 text-sm text-red-600 flex items-center animate-slide-in-left">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Enhanced Submit Button with Gradient */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`relative w-full group overflow-hidden rounded-lg font-bold text-lg
                          transition-all duration-300 ${
                  isSubmitting 
                    ? 'opacity-70 cursor-not-allowed bg-gray-400' 
                    : 'bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 hover:shadow-2xl transform hover:scale-105 hover:-translate-y-1'
                }`}
                style={{ backgroundSize: '200% 100%' }}
              >
                <span className="relative z-10 flex items-center justify-center space-x-2 px-8 py-4 text-white">
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span className="text-lg">Sending your message...</span>
                    </>
                  ) : (
                    <>
                      <span className="text-lg">Send Message</span>
                      <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                      <span className="text-xl">🚀</span>
                    </>
                  )}
                </span>
                {!isSubmitting && (
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -skew-x-12 group-hover:translate-x-full transition-all duration-700"></div>
                )}
              </button>

              {/* Enhanced Success Message with Animation */}
              {submitStatus === 'success' && (
                <div className="relative overflow-hidden bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-500 rounded-xl p-6 animate-bounce-in">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-green-200 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
                  <div className="relative flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center animate-bounce-in">
                        <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-xl text-green-800 mb-1 flex items-center gap-2">
                        Form Submitted Successfully! 
                        <span className="text-2xl animate-bounce">🎉</span>
                      </p>
                      <p className="text-green-700">Thank you! We&apos;ll get back to you soon.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {submitStatus === 'error' && (
                <div className="bg-red-50 border-2 border-red-500 rounded-lg p-4 flex items-center space-x-3 animate-slide-up">
                  <svg className="w-6 h-6 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-red-800">Submission Failed</p>
                    <p className="text-sm text-red-700">Please try again later.</p>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
