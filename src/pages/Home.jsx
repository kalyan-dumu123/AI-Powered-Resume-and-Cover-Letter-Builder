import React from "react";
import { useState } from "react";
function Home(){
  const[formData, setformData]=useState({
    CompanyName:"",
    applyingAsA:"Experienced",
    coverLetterTone:"Formal",
    jobDescription:"",
    currentResume:""
  })
  const[geminiResponse, setgeminiResponse]=useState("")
  async function HandelGenaratetData(){
    console.log(formData)
    const prompt=`You are a professional career coach and resume optimization expert. 
Your task is to generate a personalized cover letter, improve the resume content, 
and provide an ATS (Applicant Tracking System) analysis.

Inputs:
Company Name: ${formData.CompanyName}
Experience Level: ${formData.applyingAsA}  (Fresher / Experienced)
Job Description: ${formData.jobDescription}
Current Resume: ${formData.currentResume} (If empty, assume no resume exists and create a draft)
Preferred Tone: ${formData.coverLetterTone}

Output (format clearly in sections):

1. Tailored Cover Letter  
Write a professional cover letter addressed to ${formData.CompanyName}.  
Use the specified tone: ${formData.coverLetterTone}.  
Highlight relevant skills and experiences based on the job description.  

2. Updated Resume Content  
Suggest optimized resume summary, bullet points, and skills tailored to ${formData.jobDescription}.  
Ensure the content is concise, achievement-focused, and ATS-friendly.  

3. Keyword Match Analysis  
Extract the most important keywords from the job description.  
Check if they exist in the provided resume (if given).  
List missing keywords that should be added.  

4. ATS Score Estimate (0–100)  
Provide a rough ATS match score for the current resume against the job description.  
Explain the reasoning briefly (e.g., missing keywords, formatting issues, irrelevant content).  

Ensure the response is structured, clear, and easy to display in a React app.`



    const url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';
const options = {
  method: 'POST',
  headers: {
    'content-type': 'application/json',
    'X-goog-api-key': 'AIzaSyB68wAs5kCu7b9RzR8aDq6f5HXsNBfSRZI'
  },
  body: `{"contents":[{"parts":[{"text":"${prompt}"}]}]}`
};

try {
  const response = await fetch(url, options);
  const data = await response.json();
  // console.log("generted from gemeni",data);
  //   console.log("generted from gemeni",);
    setgeminiResponse(data.candidates[0].content.parts[0].text)

} catch (error) {
  console.error(error);
}
  }
//AIzaSyB68wAs5kCu7b9RzR8aDq6f5HXsNBfSRZI  (API key)
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #e0e7ff 0%, #f8fafc 100%)',
        padding: '2rem',
        fontFamily: 'Segoe UI, Arial, sans-serif'
      }}>
        <div style={{
          maxWidth: '700px',
          margin: '0 auto',
          background: '#fff',
          borderRadius: '16px',
          boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
          padding: '2.5rem 2rem',
        }}>
          <h1 style={{textAlign: 'center', fontWeight: 700, color: '#3b3b3b', marginBottom: '2rem'}}>Resume Builder</h1>
          <form>
            <div style={{marginBottom: '1.5rem'}}>
              <label htmlFor="exampleInputEmail1" style={{fontWeight: 500, color: '#374151'}}>Company Name</label>
              <input type="text" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"
                value={formData.CompanyName} onChange={(e)=>setformData({...formData,CompanyName:e.target.value})}
                style={{width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #d1d5db', marginTop: '0.5rem'}}
              />
              <div style={{fontSize: '0.9rem', color: '#6b7280', marginTop: '0.3rem'}}>Company you are applying to</div>
            </div>
            <div style={{marginBottom: '1.5rem'}}>
              <label htmlFor="appplyingAsA" style={{fontWeight: 500, color: '#374151'}}>Applying as</label>
              <select className="form-select" aria-label="Default select example" id="appplyingAsA"
                value={formData.applyingAsA} onChange={(e)=>setformData({...formData,applyingAsA:e.target.value})}
                style={{width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #d1d5db', marginTop: '0.5rem'}}
              >
                <option value="Fresher">Fresher</option>
                <option value="Experienced">Experienced</option>
              </select>
              <div style={{fontSize: '0.9rem', color: '#6b7280', marginTop: '0.3rem'}}>Are you applying as a Fresher/Experienced?</div>
            </div>
            <div style={{marginBottom: '1.5rem'}}>
              <label htmlFor="coverLetterTone" style={{fontWeight: 500, color: '#374151'}}>Cover letter tone</label>
              <select className="form-select" aria-label="Default select example" id="coverLetterTone"
                value={formData.coverLetterTone} onChange={(e)=>setformData({...formData,coverLetterTone:e.target.value})}
                style={{width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #d1d5db', marginTop: '0.5rem'}}
              >
                <option value="Formal">Formal</option>
                <option value="Informal">Informal</option>
              </select>
              <div style={{fontSize: '0.9rem', color: '#6b7280', marginTop: '0.3rem'}}>Choose the tone for your cover letter</div>
            </div>
            <div style={{marginBottom: '1.5rem'}}>
              <label htmlFor="jobDescription" style={{fontWeight: 500, color: '#374151'}}>Enter the job description</label>
              <textarea name="jobDescription" cols="30" rows="5" id="jobDescription"
                value={formData.jobDescription} onChange={(e)=>setformData({...formData,jobDescription:e.target.value})}
                style={{width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #d1d5db', marginTop: '0.5rem', resize: 'vertical'}}
              ></textarea>
            </div>
            <div style={{marginBottom: '1.5rem'}}>
              <label htmlFor="currentResume" style={{fontWeight: 500, color: '#374151'}}>Current resume</label>
              <textarea name="currentResume" cols="30" rows="5" id="currentResume"
                value={formData.currentResume} onChange={(e)=>setformData({...formData,currentResume:e.target.value})}
                style={{width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #d1d5db', marginTop: '0.5rem', resize: 'vertical'}}
              ></textarea>
            </div>
            <button type="button" className="btn btn-primary" onClick={HandelGenaratetData}
              style={{width: '100%', padding: '0.9rem', borderRadius: '8px', background: 'linear-gradient(90deg, #6366f1 0%, #60a5fa 100%)', color: '#fff', fontWeight: 600, fontSize: '1.1rem', border: 'none', marginTop: '1rem', boxShadow: '0 2px 8px rgba(99,102,241,0.08)'}}
            >Generate Cover Letter</button>
          </form>
          <div style={{marginTop: '2.5rem'}}>
            <h1 style={{fontSize: '1.5rem', color: '#3730a3', fontWeight: 700, marginBottom: '1.2rem'}}>Response from Gemini</h1>
            {geminiResponse ? (
              <div style={{whiteSpace: 'pre-wrap'}}>
                {(() => {
                  // Split response into sections using numbered headings
                  const sectionRegex = /(?:^|\n)(\d+\.\s+[^\n]+)\n([\s\S]*?)(?=(?:\n\d+\.\s+[^\n]+|$))/g;
                  const sections = [];
                  let match;
                  while ((match = sectionRegex.exec(geminiResponse)) !== null) {
                    sections.push({
                      title: match[1],
                      content: match[2].trim()
                    });
                  }
                  if (sections.length === 0) {
                    // fallback: show raw response
                    return <div>{geminiResponse}</div>;
                  }
                  return sections.map((section, idx) => (
                    <div key={idx} style={{marginBottom: '2rem'}}>
                      <h2 style={{fontSize: '1.15rem', color: '#2563eb', fontWeight: 600, marginBottom: '0.7rem'}}>{section.title}</h2>
                      <div style={{background: '#f3f4f6', padding: '1.1rem', borderRadius: '8px', fontSize: '1rem', color: '#374151', boxShadow: '0 1px 4px rgba(0,0,0,0.04)'}}>{section.content}</div>
                    </div>
                  ));
                })()}
              </div>
            ) : (
              <div style={{color: '#6b7280', fontSize: '1rem'}}>No response yet. Fill the form and click Generate.</div>
            )}
          </div>
        </div>
      </div>
    );
}
export default Home