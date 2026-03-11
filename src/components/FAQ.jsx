export default function FAQ() {

    const faqs = [
      {
        question: "How can I book movie tickets?",
        answer: "Search the movie, select cinema and choose your seats."
      },
      {
        question: "Can I cancel my ticket?",
        answer: "Yes, cancellation depends on cinema policy."
      },
      {
        question: "How will I receive my ticket?",
        answer: "Tickets will be sent to your mobile or email."
      }
    ];
  
    return (
  
      <div className="max-w-6xl mx-auto p-10">
  
        <h1 className="text-3xl font-bold mb-6">FAQ</h1>
  
        {faqs.map((faq, index) => (
  
          <div key={index} className="mb-6">
  
            <h3 className="font-semibold text-lg">
              {faq.question}
            </h3>
  
            <p className="text-white-600">
              {faq.answer}
            </p>
  
          </div>
  
        ))}
  
      </div>
  
    );
  }
  