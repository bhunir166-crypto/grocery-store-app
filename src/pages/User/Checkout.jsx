import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CreditCard, Truck, MapPin, User, Phone, Mail, Lock, CheckCircle } from 'lucide-react';

const Checkout = () => {
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'card'
  });

  const [orderItems] = useState([
    { id: 1, name: "Fresh Organic Apples", price: 299, quantity: 2 },
    { id: 2, name: "Whole Wheat Bread", price: 45, quantity: 1 },
    { id: 3, name: "Fresh Milk (1L)", price: 65, quantity: 3 }
  ]);

  const subtotal = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 500 ? 0 : 40;
  const total = subtotal + shipping;

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle checkout logic here
    alert('Order placed successfully!');
  };

  const inputStyle = {
    width: '100%',
    padding: '0.75rem',
    border: '2px solid #e9ecef',
    borderRadius: '8px',
    fontSize: '1rem',
    transition: 'border-color 0.2s ease',
    outline: 'none'
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '0.5rem',
    fontWeight: 'bold',
    color: '#2c5530'
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f8f9fa',
      padding: '2rem'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <Link to="/cart" style={{
            color: '#2c5530',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.5rem',
            borderRadius: '8px',
            transition: 'background-color 0.2s ease'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#e9ecef'}
          onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}>
            <ArrowLeft size={20} />
            Back to Cart
          </Link>
        </div>

        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: 'bold',
          color: '#2c5530',
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          Checkout
        </h1>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 400px',
          gap: '3rem',
          '@media (max-width: 768px)': {
            gridTemplateColumns: '1fr'
          }
        }}>
          {/* Left Column - Forms */}
          <div>
            <form onSubmit={handleSubmit}>
              {/* Contact Information */}
              <div style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: '2rem',
                marginBottom: '2rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}>
                <h3 style={{
                  fontSize: '1.4rem',
                  fontWeight: 'bold',
                  color: '#2c5530',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <User size={20} />
                  Contact Information
                </h3>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={labelStyle}>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    style={inputStyle}
                    onFocus={(e) => e.target.style.borderColor = '#2c5530'}
                    onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1rem'
                }}>
                  <div>
                    <label style={labelStyle}>First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      style={inputStyle}
                      onFocus={(e) => e.target.style.borderColor = '#2c5530'}
                      onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
                      placeholder="John"
                      required
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      style={inputStyle}
                      onFocus={(e) => e.target.style.borderColor = '#2c5530'}
                      onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
                      placeholder="Doe"
                      required
                    />
                  </div>
                </div>

                <div style={{ marginTop: '1rem' }}>
                  <label style={labelStyle}>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    style={inputStyle}
                    onFocus={(e) => e.target.style.borderColor = '#2c5530'}
                    onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
                    placeholder="+91 98765 43210"
                    required
                  />
                </div>
              </div>

              {/* Shipping Address */}
              <div style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: '2rem',
                marginBottom: '2rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}>
                <h3 style={{
                  fontSize: '1.4rem',
                  fontWeight: 'bold',
                  color: '#2c5530',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <Truck size={20} />
                  Shipping Address
                </h3>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={labelStyle}>Street Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    style={inputStyle}
                    onFocus={(e) => e.target.style.borderColor = '#2c5530'}
                    onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
                    placeholder="123 Main Street"
                    required
                  />
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1rem',
                  marginBottom: '1rem'
                }}>
                  <div>
                    <label style={labelStyle}>City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      style={inputStyle}
                      onFocus={(e) => e.target.style.borderColor = '#2c5530'}
                      onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
                      placeholder="Mumbai"
                      required
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>State</label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      style={inputStyle}
                      onFocus={(e) => e.target.style.borderColor = '#2c5530'}
                      onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
                      placeholder="Maharashtra"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label style={labelStyle}>PIN Code</label>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    style={inputStyle}
                    onFocus={(e) => e.target.style.borderColor = '#2c5530'}
                    onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
                    placeholder="400001"
                    required
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: '2rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}>
                <h3 style={{
                  fontSize: '1.4rem',
                  fontWeight: 'bold',
                  color: '#2c5530',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <CreditCard size={20} />
                  Payment Method
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '1rem',
                    border: formData.paymentMethod === 'card' ? '2px solid #2c5530' : '2px solid #e9ecef',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    transition: 'border-color 0.2s ease'
                  }}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === 'card'}
                      onChange={handleInputChange}
                    />
                    <CreditCard size={20} />
                    <span>Credit/Debit Card</span>
                  </label>

                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '1rem',
                    border: formData.paymentMethod === 'cod' ? '2px solid #2c5530' : '2px solid #e9ecef',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    transition: 'border-color 0.2s ease'
                  }}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={handleInputChange}
                    />
                    <MapPin size={20} />
                    <span>Cash on Delivery</span>
                  </label>
                </div>
              </div>
            </form>
          </div>

          {/* Right Column - Order Summary */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '2rem',
            height: 'fit-content',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            position: 'sticky',
            top: '2rem'
          }}>
            <h3 style={{
              fontSize: '1.4rem',
              fontWeight: 'bold',
              marginBottom: '1.5rem',
              color: '#2c5530'
            }}>Order Summary</h3>

            {/* Order Items */}
            <div style={{ marginBottom: '1.5rem' }}>
              {orderItems.map((item) => (
                <div key={item.id} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0.75rem 0',
                  borderBottom: '1px solid #e9ecef'
                }}>
                  <div>
                    <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{item.name}</div>
                    <div style={{ color: '#6c757d', fontSize: '0.8rem' }}>Qty: {item.quantity}</div>
                  </div>
                  <div style={{ fontWeight: 'bold' }}>₹{item.price * item.quantity}</div>
                </div>
              ))}
            </div>

            {/* Pricing */}
            <div style={{ marginBottom: '1rem' }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '0.5rem'
              }}>
                <span>Subtotal:</span>
                <span>₹{subtotal}</span>
              </div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '0.5rem'
              }}>
                <span>Shipping:</span>
                <span style={{ color: shipping === 0 ? '#28a745' : 'inherit' }}>
                  {shipping === 0 ? 'FREE' : `₹${shipping}`}
                </span>
              </div>
            </div>

            <hr style={{ margin: '1rem 0', border: 'none', borderTop: '2px solid #e9ecef' }} />

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '1.2rem',
              fontWeight: 'bold',
              marginBottom: '2rem',
              color: '#2c5530'
            }}>
              <span>Total:</span>
              <span>₹{total}</span>
            </div>

            <button
              onClick={handleSubmit}
              style={{
                backgroundColor: '#2c5530',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                padding: '1rem 2rem',
                width: '100%',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'background-color 0.3s ease',
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#1e3a21'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#2c5530'}
            >
              <Lock size={16} />
              Place Order
            </button>

            <p style={{
              fontSize: '0.8rem',
              color: '#6c757d',
              textAlign: 'center',
              margin: 0
            }}>
              <CheckCircle size={12} style={{ marginRight: '0.25rem' }} />
              Secure checkout with SSL encryption
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;