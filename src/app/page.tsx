export default function Home() {
  // #region agent log
  fetch('http://127.0.0.1:7243/ingest/62f8701d-7e4d-42f5-9c50-7981ceaf96ba',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'page.tsx:2',message:'Home page rendered - page.tsx IS executing',data:{ts:Date.now()},timestamp:Date.now(),hypothesisId:'A-B-C'})}).catch(()=>{});
  // #endregion
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Welcome to Flashy Cardy</h1>
        <p className="text-lg text-muted-foreground">
          Sign in to start creating flashcards and learning!
        </p>
      </div>
    </div>
  );
}
