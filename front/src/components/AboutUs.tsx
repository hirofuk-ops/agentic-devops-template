import { Separator } from '@/components/ui/separator'

export function AboutUs() {
  return (
    <div className="container mx-auto px-6 lg:px-12 py-8 lg:py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <span className="text-4xl font-bold">DC</span>
          </div>
          <h1 className="text-5xl font-bold mb-4 tracking-tight">Demo-Create</h1>
          <p className="text-xl text-muted-foreground">
            Shaping Tomorrow's Technology Today
          </p>
        </div>

        <Separator className="my-12" />

        <div className="space-y-12">
          <section>
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              At Demo-Create, we envision a future where cutting-edge technology seamlessly integrates into everyday life. 
              Our mission is to curate and deliver the most innovative products from tomorrow, making futuristic technology 
              accessible to everyone today.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-4">Our Story</h2>
            <p className="text-muted-foreground leading-relaxed text-lg mb-4">
              Founded in 2024, Demo-Create emerged from a shared passion for innovation and design excellence. 
              Our team of visionaries and technologists came together with a singular goal: to bridge the gap 
              between futuristic concepts and practical reality.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              What started as a small collective of tech enthusiasts has grown into a leading platform for 
              next-generation products, serving customers worldwide who share our excitement for the future.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-6">Company Timeline</h2>
            <div className="space-y-6">
              <div className="border-l-2 border-primary pl-6 pb-6">
                <div className="text-sm font-mono text-primary mb-1">2024 Q1</div>
                <h3 className="text-xl font-semibold mb-2">Foundation</h3>
                <p className="text-muted-foreground">
                  Demo-Create officially launched with a carefully curated selection of 5 groundbreaking products.
                </p>
              </div>

              <div className="border-l-2 border-primary pl-6 pb-6">
                <div className="text-sm font-mono text-primary mb-1">2024 Q2</div>
                <h3 className="text-xl font-semibold mb-2">Expansion</h3>
                <p className="text-muted-foreground">
                  Expanded our catalog to over 20 products and established partnerships with leading tech innovators.
                </p>
              </div>

              <div className="border-l-2 border-primary pl-6 pb-6">
                <div className="text-sm font-mono text-primary mb-1">2024 Q3</div>
                <h3 className="text-xl font-semibold mb-2">Global Reach</h3>
                <p className="text-muted-foreground">
                  Launched international shipping and reached 10,000 satisfied customers worldwide.
                </p>
              </div>

              <div className="border-l-2 border-accent pl-6">
                <div className="text-sm font-mono text-accent mb-1">2024 Q4</div>
                <h3 className="text-xl font-semibold mb-2">Innovation Hub</h3>
                <p className="text-muted-foreground">
                  Opened our flagship innovation center and introduced exclusive pre-order programs for upcoming tech.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="text-xl font-semibold mb-2">Innovation First</h3>
                <p className="text-muted-foreground">
                  We seek out and showcase the most forward-thinking products that push technological boundaries.
                </p>
              </div>
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="text-xl font-semibold mb-2">Quality Assured</h3>
                <p className="text-muted-foreground">
                  Every product undergoes rigorous testing to ensure it meets our high standards of excellence.
                </p>
              </div>
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="text-xl font-semibold mb-2">Customer Focused</h3>
                <p className="text-muted-foreground">
                  Your satisfaction drives everything we do, from product selection to delivery experience.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
