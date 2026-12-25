// Ready questions with their written answers.
window.askGuide=async q=>{ const f=FAQ.find(x=>x.q===q); return {answer:f?f.a:"",points:f?f.b:[],src:"guide"}; };
