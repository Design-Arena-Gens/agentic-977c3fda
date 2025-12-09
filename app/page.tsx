'use client'

import { useState, FormEvent } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    adSpend: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
      setFormData({ name: '', email: '', company: '', phone: '', adSpend: '', message: '' })
    }, 1500)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <main className={styles.main}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.container}>
          <div className={styles.logo}>ADCRAZE</div>
          <nav className={styles.nav}>
            <a href="#results">Results</a>
            <a href="#how">How It Works</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact" className={styles.ctaButton}>Get Started</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <div className={styles.heroText}>
              <h1 className={styles.heroTitle}>
                Stop Wasting Money on Ads That Don't Convert
              </h1>
              <p className={styles.heroSubtitle}>
                We only win when you win. Performance-based advertising that scales your revenue—not your costs.
              </p>
              <div className={styles.heroStats}>
                <div className={styles.stat}>
                  <div className={styles.statNumber}>3.2x</div>
                  <div className={styles.statLabel}>Average ROAS</div>
                </div>
                <div className={styles.stat}>
                  <div className={styles.statNumber}>$47M+</div>
                  <div className={styles.statLabel}>Revenue Generated</div>
                </div>
                <div className={styles.stat}>
                  <div className={styles.statNumber}>98%</div>
                  <div className={styles.statLabel}>Client Retention</div>
                </div>
              </div>
              <a href="#contact" className={styles.heroCta}>
                Book Free Strategy Call
              </a>
              <p className={styles.heroNote}>No commitment. No sales pitch. Just strategy.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className={styles.problem}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Tired of Burning Cash on Ads?</h2>
          <div className={styles.problemGrid}>
            <div className={styles.problemCard}>
              <span className={styles.problemIcon}>📉</span>
              <h3>Rising Costs, Falling Returns</h3>
              <p>Your ad spend keeps climbing, but conversions are flat. Something's broken.</p>
            </div>
            <div className={styles.problemCard}>
              <span className={styles.problemIcon}>🎯</span>
              <h3>Targeting the Wrong People</h3>
              <p>Clicks don't pay the bills. You need qualified leads that actually convert.</p>
            </div>
            <div className={styles.problemCard}>
              <span className={styles.problemIcon}>📊</span>
              <h3>Zero Transparency</h3>
              <p>Your agency sends pretty reports but can't explain why sales aren't growing.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className={styles.solution} id="how">
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>How We're Different</h2>
          <p className={styles.sectionSubtitle}>
            Performance-based advertising means we eat our own cooking. No fluff. No excuses. Just results.
          </p>
          <div className={styles.solutionGrid}>
            <div className={styles.solutionCard}>
              <div className={styles.solutionNumber}>01</div>
              <h3>Pay for Performance</h3>
              <p>We tie our compensation to your results. If you don't win, we don't either.</p>
            </div>
            <div className={styles.solutionCard}>
              <div className={styles.solutionNumber}>02</div>
              <h3>Full Funnel Optimization</h3>
              <p>From first click to final sale, we optimize every touchpoint for maximum ROI.</p>
            </div>
            <div className={styles.solutionCard}>
              <div className={styles.solutionNumber}>03</div>
              <h3>Real-Time Dashboard</h3>
              <p>See exactly where your budget goes and what returns it generates—24/7 transparency.</p>
            </div>
            <div className={styles.solutionCard}>
              <div className={styles.solutionNumber}>04</div>
              <h3>Dedicated Growth Partner</h3>
              <p>No rotating account managers. You get one expert who knows your business inside-out.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className={styles.results} id="results">
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Real Results, Real Clients</h2>
          <div className={styles.resultsGrid}>
            <div className={styles.resultCard}>
              <div className={styles.resultMetric}>427%</div>
              <div className={styles.resultLabel}>Revenue Increase</div>
              <p className={styles.resultDescription}>
                E-commerce brand scaled from $50K to $264K monthly revenue in 6 months
              </p>
              <div className={styles.resultIndustry}>E-commerce • Fashion</div>
            </div>
            <div className={styles.resultCard}>
              <div className={styles.resultMetric}>$2.14M</div>
              <div className={styles.resultLabel}>Revenue Generated</div>
              <p className={styles.resultDescription}>
                SaaS company achieved 5.8x ROAS on $370K ad spend in Q1 2024
              </p>
              <div className={styles.resultIndustry}>SaaS • B2B</div>
            </div>
            <div className={styles.resultCard}>
              <div className={styles.resultMetric}>68%</div>
              <div className={styles.resultLabel}>Cost Per Lead Reduction</div>
              <p className={styles.resultDescription}>
                Service business cut CPL from $127 to $41 while doubling lead volume
              </p>
              <div className={styles.resultIndustry}>Services • Local</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className={styles.pricing} id="pricing">
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Transparent Pricing</h2>
          <p className={styles.sectionSubtitle}>No hidden fees. No surprise charges. Just straightforward pricing.</p>
          <div className={styles.pricingGrid}>
            <div className={styles.pricingCard}>
              <h3 className={styles.pricingTier}>Performance</h3>
              <div className={styles.pricingPrice}>
                <span className={styles.pricingAmount}>10-15%</span>
                <span className={styles.pricingPeriod}>of ad spend</span>
              </div>
              <ul className={styles.pricingFeatures}>
                <li>✓ Multi-channel campaigns</li>
                <li>✓ Monthly strategy calls</li>
                <li>✓ Real-time dashboard</li>
                <li>✓ A/B testing & optimization</li>
                <li>✓ Monthly performance reports</li>
              </ul>
              <a href="#contact" className={styles.pricingCta}>Get Started</a>
              <p className={styles.pricingNote}>Best for $10K-$50K/month ad spend</p>
            </div>
            <div className={`${styles.pricingCard} ${styles.featured}`}>
              <div className={styles.featuredBadge}>Most Popular</div>
              <h3 className={styles.pricingTier}>Performance Plus</h3>
              <div className={styles.pricingPrice}>
                <span className={styles.pricingAmount}>8-12%</span>
                <span className={styles.pricingPeriod}>of ad spend</span>
              </div>
              <ul className={styles.pricingFeatures}>
                <li>✓ Everything in Performance</li>
                <li>✓ Weekly strategy calls</li>
                <li>✓ Landing page optimization</li>
                <li>✓ Advanced attribution modeling</li>
                <li>✓ Dedicated account manager</li>
                <li>✓ Priority support</li>
              </ul>
              <a href="#contact" className={styles.pricingCta}>Get Started</a>
              <p className={styles.pricingNote}>Best for $50K-$200K/month ad spend</p>
            </div>
            <div className={styles.pricingCard}>
              <h3 className={styles.pricingTier}>Enterprise</h3>
              <div className={styles.pricingPrice}>
                <span className={styles.pricingAmount}>Custom</span>
                <span className={styles.pricingPeriod}>pricing</span>
              </div>
              <ul className={styles.pricingFeatures}>
                <li>✓ Everything in Performance Plus</li>
                <li>✓ Custom contract terms</li>
                <li>✓ Multi-brand support</li>
                <li>✓ Dedicated team</li>
                <li>✓ White-glove onboarding</li>
                <li>✓ API integrations</li>
              </ul>
              <a href="#contact" className={styles.pricingCta}>Contact Sales</a>
              <p className={styles.pricingNote}>Best for $200K+ monthly ad spend</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.container}>
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>Ready to Stop Wasting Ad Spend?</h2>
            <p className={styles.ctaText}>
              Book a free 30-minute strategy call. We'll audit your current campaigns and show you exactly where you're leaving money on the table.
            </p>
            <a href="#contact" className={styles.ctaButton}>Book Your Free Audit</a>
            <p className={styles.ctaNote}>⚡ Limited to 5 new clients per month</p>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className={styles.contact} id="contact">
        <div className={styles.container}>
          <div className={styles.contactGrid}>
            <div className={styles.contactInfo}>
              <h2 className={styles.contactTitle}>Let's Talk Growth</h2>
              <p className={styles.contactText}>
                Fill out the form and we'll reach out within 24 hours to schedule your free strategy session.
              </p>
              <div className={styles.contactDetails}>
                <div className={styles.contactDetail}>
                  <span className={styles.contactIcon}>📧</span>
                  <div>
                    <div className={styles.contactDetailLabel}>Email</div>
                    <div className={styles.contactDetailValue}>hello@adcraze.com</div>
                  </div>
                </div>
                <div className={styles.contactDetail}>
                  <span className={styles.contactIcon}>📞</span>
                  <div>
                    <div className={styles.contactDetailLabel}>Phone</div>
                    <div className={styles.contactDetailValue}>(555) 123-4567</div>
                  </div>
                </div>
              </div>
            </div>
            <form className={styles.contactForm} onSubmit={handleSubmit}>
              {submitStatus === 'success' && (
                <div className={styles.successMessage}>
                  Thanks! We'll be in touch within 24 hours.
                </div>
              )}
              <div className={styles.formGroup}>
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="company">Company</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="phone">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="adSpend">Current Monthly Ad Spend</label>
                <select
                  id="adSpend"
                  name="adSpend"
                  value={formData.adSpend}
                  onChange={handleChange}
                >
                  <option value="">Select range</option>
                  <option value="under-5k">Under $5K</option>
                  <option value="5k-10k">$5K - $10K</option>
                  <option value="10k-50k">$10K - $50K</option>
                  <option value="50k-100k">$50K - $100K</option>
                  <option value="100k-plus">$100K+</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="message">What's your biggest advertising challenge?</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>
              <button
                type="submit"
                className={styles.submitButton}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Book Free Strategy Call'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerContent}>
            <div className={styles.footerBrand}>
              <div className={styles.footerLogo}>ADCRAZE</div>
              <p>Performance-based advertising that scales your revenue—not your costs.</p>
            </div>
            <div className={styles.footerLinks}>
              <div className={styles.footerColumn}>
                <h4>Company</h4>
                <a href="#results">Case Studies</a>
                <a href="#how">How It Works</a>
                <a href="#pricing">Pricing</a>
              </div>
              <div className={styles.footerColumn}>
                <h4>Resources</h4>
                <a href="#">Blog</a>
                <a href="#">Ad Calculator</a>
                <a href="#">Free Audit</a>
              </div>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p>&copy; 2024 Adcraze. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
