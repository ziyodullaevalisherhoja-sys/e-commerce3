import React from 'react';
import './Legal.css';

const Legal = () => {
  return (
    <div className="legal-page">
      <div className="container">
        <div className="legal-header text-center">
          <p className="subtitle">Terms of service</p>
          <h1>Legal Information</h1>
          <p>If you have any questions you can report them below with the following information, so that it is easy for us to reply to your message.</p>
        </div>

        <div className="legal-layout">
          <aside className="legal-sidebar">
            <ul>
              <li className="active">Terms of Service</li>
              <li>Privacy Policy</li>
              <li>Type of data collected</li>
              <li>The purposes of processing</li>
              <li>Effective date</li>
              <li>Privacy Policy</li>
              <li>Subscriber Data</li>
              <li>Privacy Policy</li>
              <li>App Subscription</li>
              <li>Developer Apps</li>
              <li>Data Protection Law</li>
              <li>Subscription</li>
              <li>Payments</li>
            </ul>
          </aside>

          <main className="legal-content">
            <section>
              <h2>Privacy Policy</h2>
              <p>THE PRIVACY POLICY FOR DEVELOPLI ("POLICY") DESCRIBES HOW YOUR PERSONAL INFORMATION IS COLLECTED, USED, AND SHARED WHEN YOU VISIT OR MAKE A PURCHASE FROM DEVELOPLI (THE "SITE"). DEVELOPLI RESERVES THE RIGHT TO CHANGE THE TERMS OF THIS POLICY AT ANY TIME WITHOUT NOTICE. BY USING THE SITE, YOU AGREE TO THE TERMS OF THIS POLICY.</p>
            </section>

            <section>
              <h3>1. Mode and place of processing the data</h3>
              <h4>1.1 Methods of processing</h4>
              <p>The Owner takes appropriate security measures to prevent unauthorized access, disclosure, modification, or unauthorized destruction of the Data. Data processing is carried out using computers and/or IT enabled tools, following organizational procedures and modes strictly related to the purposes indicated.</p>
              <p>In addition to the Owner, in some cases, the Data may be accessible to certain types of persons in charge, involved with the operation of this Application (administration, sales, marketing, legal, system administration) or external parties (such as third-party technical service providers, mail carriers, hosting providers, IT companies, communications agencies) appointed, if necessary, as Data Processors by the Owner.</p>
            </section>

            <section>
              <h4>1.2 Legal basis of processing</h4>
              <p>The Owner may process Personal Data relating to Users if one of the following applies: Users have given their consent for one or more specific purposes. Note: Under some legislations the Owner may be allowed to process Personal Data until the User objects to such processing ("opt-out"), without having to rely on consent or any other of the following legal bases. This, however, does not apply, whenever the processing of Personal Data is subject to European data protection law;</p>
              <ul>
                <li>provision of Data is necessary for the performance of an agreement with the User and/or for any pre-contractual obligations thereof;</li>
                <li>processing is necessary for compliance with a legal obligation to which the Owner is subject;</li>
                <li>processing is related to a task that is carried out in the public interest or in the exercise of official authority vested in the Owner;</li>
                <li>processing is necessary for the purposes of the legitimate interests pursued by the Owner or by a third party.</li>
              </ul>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Legal;
