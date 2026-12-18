import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  return (
    <section id="about" className="py-20 bg-section-bg">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              About <span className="text-primary">Me</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Image */}
            <div className="relative">
              <div className="relative">
                <img 
                  src="/lovable-uploads/akhila-profile.jpg" 
                  alt="Akhila Rekulapadu" 
                  className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-accent rounded-full opacity-20"></div>
                <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-primary rounded-full"></div>
              </div>
            </div>

            {/* Right Side - Content */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Data Scientist & AI/ML Engineer
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  I'm a Data Scientist with 2 years of experience across Machine Learning, Generative AI,
                  NLP and Python-based automation. I currently work as a Junior Data Scientist at SustainCred,
                  building AI-powered solutions for carbon credit and sustainability applications.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  My work spans recommendation systems, RAG applications, LLM-powered document generation
                  workflows, Monte Carlo simulation models, chatbots and data validation pipelines. I work
                  with Python, SQL, scikit-learn, TensorFlow, PyTorch, LangChain and Streamlit, and I enjoy
                  turning complex, rule-heavy domains into reliable, traceable software.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Before SustainCred, I built ML and NLP systems through internships at Megaminds IT Services,
                  Elevate Labs (Best Performer) and RamanaSoft, covering intrusion detection, sentiment analysis,
                  fraud detection and RAG-based chatbots. I'm NVIDIA DLI certified in Transformer-based NLP.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 mt-8">
                <Card className="bg-card border-border">
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl font-bold text-primary mb-2">2</div>
                    <div className="text-muted-foreground text-sm">Years of Experience</div>
                  </CardContent>
                </Card>
                <Card className="bg-card border-border">
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl font-bold text-secondary mb-2">4</div>
                    <div className="text-muted-foreground text-sm">Internships</div>
                  </CardContent>
                </Card>
                <Card className="bg-card border-border">
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl font-bold text-primary mb-2">5+</div>
                    <div className="text-muted-foreground text-sm">Projects Completed</div>
                  </CardContent>
                </Card>
              </div>

              {/* Personal Info */}
              <div className="space-y-3 mt-8">
                <div className="flex items-center">
                  <span className="text-foreground font-semibold w-24">Name:</span>
                  <span className="text-muted-foreground">Akhila Rekulapadu</span>
                </div>
                <div className="flex items-center">
                  <span className="text-foreground font-semibold w-24">Email:</span>
                  <span className="text-muted-foreground">akhilar617@gmail.com</span>
                </div>
                <div className="flex items-center">
                  <span className="text-foreground font-semibold w-24">Phone:</span>
                  <span className="text-muted-foreground">+91 8790118966</span>
                </div>
                <div className="flex items-center">
                  <span className="text-foreground font-semibold w-24">Location:</span>
                  <span className="text-muted-foreground">Hyderabad, India</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;