// Insight posts that live in the frontend instead of the CMS.
//
// cmsCache merges these into the CMS blog endpoints, so they appear on the
// insights pages, the "Latest Insights" cards and their own detail pages
// exactly like CMS posts. Each entry uses the same shape as the CMS response.
// `main_image` is an imported asset URL, which cmsImage() leaves untouched.
import ciigVpElect from "../assets/purpleinsight/ciig-vp-elect.jpeg";
import ntcaCustomerServiceAward from "../assets/purpleinsight/ntca-2026-customer-service-award.jpeg";
import iso9001Certification from "../assets/purpleinsight/iso-9001-2015-certification.jpeg";

export const LOCAL_INSIGHTS = [
    {
        id: "coronation-insurance-ghana-achieves-iso-9001-2015-certification",
        caption: "Coronation Insurance Ghana Ltd Achieves ISO 9001:2015 Quality Management System Certification",
        excerpt: "Certification underscores the company's commitment to operational excellence, quality assurance and the continuous improvement of its insurance services.",
        category: "Awards & Recognition",
        seo_title: "Coronation Insurance Ghana Achieves ISO 9001:2015 Certification",
        meta_description: "Coronation Insurance Ghana Ltd achieves ISO 9001:2015 Quality Management System Certification, affirming its commitment to quality and operational excellence.",
        main_image: iso9001Certification,
        pdf_file: null,
        created_at: "2026-12-08T09:00:00Z",
        body: `
<p><em>Certification underscores the company's commitment to operational excellence, quality assurance and the continuous improvement of its insurance services.</em></p>
<p><strong>ACCRA, GHANA:</strong> Coronation Insurance Ghana Ltd has achieved the ISO 9001:2015 Quality Management System Certification, an important corporate milestone that affirms the company's commitment to maintaining internationally recognised quality management standards across its insurance operations.</p>
<p>The certification follows an assessment and registration by TNV Global Limited, confirming that Coronation Insurance Ghana's Quality Management System conforms to the requirements of the ISO 9001:2015 standard.</p>
<p>The certification scope covers the provision of General and Special-Risk Insurance Services, including product development, underwriting, risk assessment, policy administration, customer service, claims management and settlement for Property, Fire, Marine, Goods-in-Transit and Risk Insurance products delivered through Bancassurance, Brokers and Agents.</p>
<p>ISO 9001:2015 is an internationally recognised standard that establishes requirements for effective quality management systems. Its framework supports organisations in strengthening process controls, improving operational consistency, meeting customer and applicable regulatory requirements, and institutionalising continuous improvement.</p>
<p>For Coronation Insurance Ghana LTD, achieving this certification represents a formal recognition of its commitment to embedding quality management principles across its core business functions. It reinforces the importance of clearly defined operational processes, effective management controls, accountability and the consistent application of established quality standards throughout the insurance value chain.</p>
<p>The certification further demonstrates the company's commitment to maintaining disciplined operational practices across its underwriting, risk assessment, policy administration and claims management functions. These are critical areas of insurance operations where process integrity, accuracy and consistency contribute significantly to service quality and stakeholder confidence.</p>
<p>Commenting on the significance of the achievement, the company noted that the certification reflects its broader commitment to strengthening institutional standards and ensuring that quality remains an integral consideration in its business processes and service delivery.</p>
<p>The achievement is also a reflection of the collective efforts of the company's leadership and employees in supporting the implementation and maintenance of a structured Quality Management System. It reinforces the organization’s focus on operational accountability, process effectiveness and a sustained culture of performance improvement.</p>
<p>Coronation Insurance Ghana LTD acknowledges that certification represents an ongoing responsibility rather than a final destination. The company remains committed to maintaining the requirements of the ISO 9001:2015 standard through continuous monitoring, performance evaluation and the systematic improvement of its Quality Management System.</p>
<p>The certification was initially registered on 16 November 2026 and is valid until 15 November 2029, subject to the applicable certification and surveillance requirements.</p>
<p>This milestone further strengthens Coronation Insurance Ghana's institutional commitment to quality, reinforcing its determination to deliver reliable insurance services and maintain the confidence of its customers, intermediaries, corporate partners and other stakeholders.</p>
<p>Coronation Insurance Ghana LTD remains committed to upholding the highest standards of quality management and operational excellence in the delivery of its insurance services.</p>
`.trim(),
    },
    {
        id: "coronation-insurance-ghana-wins-customer-service-digital-experience-award-2026",
        caption: "Coronation Insurance Ghana Wins Excellence in Customer Service and Digital Experience Award at National Technology & Communications Awards 2026",
        excerpt: "Coronation Insurance Ghana Ltd has been honoured with the Excellence in Customer Service and Digital Experience Award at the National Technology & Communications Awards 2026.",
        category: "Awards & Recognition",
        // Optional per-post SEO; the detail pages fall back to their defaults.
        seo_title: "Coronation Insurance Ghana Wins Customer Service and Digital Experience Award 2026",
        meta_description: "Coronation Insurance Ghana wins the Excellence in Customer Service and Digital Experience Award at the National Technology & Communications Awards 2026.",
        main_image: ntcaCustomerServiceAward,
        pdf_file: null,
        created_at: "2026-12-02T09:00:00Z",
        body: `
<p>Coronation Insurance Ghana Ltd has been honoured with the Excellence in Customer Service and Digital Experience Award at the National Technology &amp; Communications Awards 2026, in recognition of its commitment to delivering exceptional customer experiences through innovation, technology and responsive service.</p>
<p>The award underscores the company's continued efforts to leverage digital solutions to make insurance more accessible, convenient and seamless for individuals and businesses across Ghana.</p>
<p>At Coronation Insurance Ghana, customer experience is at the heart of how we do business. We continuously explore and invest in innovative digital solutions that simplify processes, enhance service delivery and provide customers with greater convenience and flexibility in accessing our services.</p>
<p>Key initiatives driving this commitment include eCoronation (<a href="https://www.ecoronation.com" target="_blank" rel="noopener noreferrer">www.ecoronation.com</a>), our online insurance self-service platform, which enables customers to conveniently access insurance services digitally. This is complemented by our dedicated online claims portal, which provides an additional channel for customers to engage with us and access claims-related services. We have also strengthened our digital distribution capabilities through our integration with the MTN MoMo App, enabling customers to conveniently purchase Business Protection Insurance through the platform.</p>
<p>Beyond digital innovation, Coronation Insurance Ghana remains committed to building a strong customer-centric culture, continuously improving customer touchpoints and ensuring that customers receive timely, efficient and reliable support at every stage of their insurance journey.</p>
<p>This recognition reflects the collective dedication of our employees, partners and stakeholders, whose contributions continue to advance our ambition of delivering superior customer experiences and creating lasting value for our customers.</p>
<p>As we celebrate this achievement, we remain focused on pushing the boundaries of innovation, strengthening our digital capabilities and evolving our service delivery to meet the changing needs and expectations of our customers.</p>
<p><strong>At Coronation Insurance Ghana, what matters to you, matters to us.</strong></p>
`.trim(),
    },
    {
        id: "dr-yaw-adom-boateng-ciig-vice-president-elect",
        caption: "Coronation Insurance Ghana MD, Dr Yaw Adom-\u2060Boateng, Earns Top CIIG Leadership Role",
        excerpt: "The Managing Director of Coronation Insurance Ghana, Dr Yaw Adom-Boateng, has been elected Vice President-Elect of the Chartered Institute of Insurers Ghana (CIIG).",
        category: "News",
        main_image: ciigVpElect,
        pdf_file: null,
        created_at: "2026-11-10T08:00:00Z",
        body: `
<p>The Managing Director of Coronation Insurance Ghana, Dr Yaw Adom-Boateng, has been elected Vice President-Elect of the Chartered Institute of Insurers Ghana (CIIG), following a unanimous vote of confidence at the Institute’s Annual General Meeting (AGM) held last week at the Lancaster Hotel in Kumasi.</p>
<p>His election represents a significant professional milestone and recognition of his leadership, industry experience and contribution to Ghana’s insurance sector.</p>
<p>The appointment comes at an important time for the insurance industry, as it continues to navigate changing customer expectations, technological advancements and the need to deepen insurance penetration across the country. Strong industry leadership and collaboration remain essential to building public confidence, promoting professionalism and positioning insurance as a key contributor to Ghana’s economic development.</p>
<p>As Managing Director of Coronation Insurance Ghana, Dr Adom-Boateng provides strategic leadership for the company's operations, business development and growth agenda. His approach reflects a commitment to strengthening the company's market position while championing innovation, service excellence and the delivery of relevant insurance solutions to individuals and businesses.</p>
<p>His election also highlights Coronation Insurance Ghana’s growing contribution to leadership and professional development within the insurance industry.</p>
<p>The Chartered Institute of Insurers Ghana is a leading professional body committed to advancing insurance education, professional standards, ethical conduct and excellence among practitioners. Its leadership plays an important role in shaping the direction of the profession and supporting the development of a resilient and competitive insurance industry.</p>
<p>Dr Adom-Boateng’s election to the Institute’s leadership is expected to provide an opportunity to contribute further to these objectives, drawing on his experience in the insurance sector and his understanding of the industry's evolving landscape.</p>
<p>Commenting on the achievement, Coronation Insurance Ghana celebrates the recognition as a testament to Dr Adom-Boateng’s professional standing and leadership within the industry. The company remains committed to supporting initiatives that advance the insurance profession and strengthen the sector's contribution to national development.</p>
<p>Coronation Insurance Ghana congratulates Dr Yaw Adom-Boateng on this well-deserved achievement and wishes him success in his new leadership responsibility.</p>
`.trim(),
    },
];

const stripTags = (value) => (value || "").replace(/<\/?[^>]+(>|$)/g, "").trim().toLowerCase();
const newestFirst = (a, b) => new Date(b.created_at) - new Date(a.created_at);

export function findLocalInsight(id) {
    return LOCAL_INSIGHTS.find((post) => String(post.id) === String(id));
}

// Rewrites a CMS blog response so it includes the local posts.
// Returns the original body untouched for any other endpoint or bad payload.
export function mergeLocalInsights(url, body) {
    const path = url.split("?")[0];
    let data;
    try {
        data = JSON.parse(body);
    } catch {
        return body;
    }
    if (!Array.isArray(data)) return body;

    const cardsOnly = ({ body: _body, ...card }) => card; // eslint-disable-line no-unused-vars

    if (path.endsWith("/api/published-blogs/cards")) {
        return JSON.stringify([...LOCAL_INSIGHTS.map(cardsOnly), ...data].sort(newestFirst));
    }
    if (path.endsWith("/api/published-blogs/cards/latest-two")) {
        return JSON.stringify([...LOCAL_INSIGHTS.map(cardsOnly), ...data].sort(newestFirst).slice(0, 2));
    }
    if (path.endsWith("/api/blog-categories")) {
        const known = new Set(data.map((c) => stripTags(c.category)));
        const extra = [...new Set(LOCAL_INSIGHTS.map((p) => p.category))]
            .filter((name) => !known.has(stripTags(name)))
            .map((name) => ({ category: name }));
        return JSON.stringify([...data, ...extra]);
    }
    return body;
}

