export interface Guide {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  content: string;
}

export const guides: Guide[] = [
  {
    slug: 'ultimate-guide-prompting-ai-image-models',
    title: 'The Ultimate Guide to Prompting AI Image Models',
    excerpt: 'Master the art of AI image prompting — from foundational techniques to advanced professional strategies used by top creative agencies.',
    category: 'Prompting',
    readTime: '12 min read',
    content: `<p>The difference between a mediocre AI image and a stunning one almost always comes down to the prompt. After generating tens of thousands of images for commercial clients, here's everything we've learned about effective prompting.</p>

<h2>The Anatomy of a Professional Prompt</h2>

<p>Every effective prompt has five layers, and mastering each layer is essential for professional-quality output:</p>

<h3>1. Subject Definition</h3>

<p>Be specific about what you're depicting. Instead of "a woman," try "a tall, elegant woman in her 30s with sharp cheekbones and a confident posture." The more precise your subject description, the less the model has to guess — and guesses lead to generic results.</p>

<h3>2. Environmental Context</h3>

<p>Place your subject in a specific world. "In a minimalist white gallery with polished concrete floors and diffused overhead lighting" gives the model a clear spatial context. Include details about scale, atmosphere, and mood: "vast," "intimate," "claustrophobic," "ethereal."</p>

<h3>3. Technical Specifications</h3>

<p>This is where professional prompts diverge from amateur ones. Include:</p>

<ul>
<li><strong>Camera and lens:</strong> "shot on Hasselblad H6D with 100mm lens" or "wide-angle 24mm perspective"</li>
<li><strong>Lighting:</strong> "soft key light from the upper left, no fill, deep shadows" or "backlit with golden hour sun creating rim lighting"</li>
<li><strong>Depth of field:</strong> "shallow depth of field, f/1.4" or "deep focus, everything sharp"</li>
<li><strong>Film stock:</strong> "Kodak Portra 400 colour palette" or "high-contrast black and white like Tri-X pushed to 1600"</li>
</ul>

<h3>4. Style and Reference</h3>

<p>Anchor your prompt in a recognisable visual language. "In the style of Peter Lindbergh's 1990s Vogue editorials" communicates an enormous amount of aesthetic information. Reference specific photographers, art movements, or visual styles that align with your vision.</p>

<h3>5. Negative Prompting</h3>

<p>Equally important is what you DON'T want. Use negative prompts to exclude common AI artefacts: "no artificial bokeh, no oversaturated colours, no uncanny valley skin texture, no generic stock photo composition."</p>

<h2>Advanced Techniques</h2>

<h3>Iterative Refinement</h3>

<p>Professional AI work is never one-shot. Generate 20-50 variations, select the strongest candidates, then refine through img2img, inpainting, and prompt adjustment. The final image in a commercial project is typically the result of 50-200 generations.</p>

<h3>Multi-Model Compositing</h3>

<p>Generate different elements in different models — Midjourney for the overall composition, Flux for precise text elements, custom LoRAs for brand-specific textures — then composite in Photoshop or After Effects.</p>

<h3>Style Locking</h3>

<p>For campaign consistency, develop a "style prompt" that remains constant across all generations, with only the subject and composition changing. This ensures visual coherence across a campaign of dozens or hundreds of images.</p>

<h3>Seed Control</h3>

<p>When you find a composition that works, lock the seed and iterate on specific elements. This allows you to refine details without losing the overall structure that made the initial generation compelling.</p>

<h2>Common Mistakes to Avoid</h2>

<ul>
<li><strong>Over-prompting:</strong> Cramming too many concepts into a single prompt dilutes each element. Focus on 3-4 key qualities.</li>
<li><strong>Under-specifying lighting:</strong> Lighting makes or breaks an image. Always include lighting direction, quality, and colour temperature.</li>
<li><strong>Ignoring composition:</strong> Use compositional terms: "rule of thirds," "centred symmetrical," "diagonal leading lines."</li>
<li><strong>Generic style references:</strong> "Cinematic" means nothing specific. Instead, reference a specific cinematographer, film, or visual era.</li>
</ul>`,
  },
  {
    slug: 'ai-video-generation-models-compared',
    title: 'AI Video Generation: Models Compared',
    excerpt: 'A comprehensive comparison of the leading AI video generation models — capabilities, use cases, and which to choose for your project.',
    category: 'Technology',
    readTime: '10 min read',
    content: `<p>The AI video generation landscape has evolved rapidly through 2025, with multiple models now capable of producing commercially viable content. Here's our honest assessment of each major model based on extensive production experience.</p>

<h2>Sora (OpenAI)</h2>

<p>Sora remains the most capable general-purpose video generation model available. Its understanding of physics, temporal consistency, and photorealistic rendering is unmatched for most use cases.</p>

<p><strong>Strengths:</strong></p>
<ul>
<li>Best-in-class photorealism for human subjects</li>
<li>Strong temporal consistency across longer sequences (up to 60s)</li>
<li>Excellent physics simulation (water, fabric, light)</li>
<li>Good prompt adherence for complex scenes</li>
</ul>

<p><strong>Weaknesses:</strong></p>
<ul>
<li>Limited style control compared to Runway</li>
<li>Slower generation times</li>
<li>Occasional temporal artefacts in fast motion</li>
<li>Higher cost per generation</li>
</ul>

<p><strong>Best for:</strong> Brand films, product showcases, anything requiring photorealistic human subjects.</p>

<h2>Runway Gen-3 Alpha</h2>

<p>Runway has carved out a niche as the creative professional's choice. Gen-3 Alpha offers more stylistic control than any competitor, making it ideal for art-directed content.</p>

<p><strong>Strengths:</strong></p>
<ul>
<li>Excellent style transfer and aesthetic control</li>
<li>Strong motion brush and directional controls</li>
<li>Good integration with professional editing workflows</li>
<li>Fast iteration cycle</li>
</ul>

<p><strong>Weaknesses:</strong></p>
<ul>
<li>Shorter maximum duration (10-18s per generation)</li>
<li>Less photorealistic than Sora for human faces</li>
<li>Occasional colour shifts between keyframes</li>
</ul>

<p><strong>Best for:</strong> Stylised content, abstract visuals, music videos, experimental filmmaking.</p>

<h2>Kling (Kuaishou)</h2>

<p>Kling has emerged as a powerful option for motion-heavy content. Its understanding of camera movement and physical action sequences is notably strong.</p>

<p><strong>Strengths:</strong></p>
<ul>
<li>Excellent camera movement simulation</li>
<li>Strong action and motion sequences</li>
<li>Good prompt adherence for dynamic scenes</li>
<li>Competitive pricing</li>
</ul>

<p><strong>Weaknesses:</strong></p>
<ul>
<li>Inconsistent quality across different content types</li>
<li>Less refined aesthetic sensibility</li>
<li>Occasional artefacts in fine details</li>
</ul>

<p><strong>Best for:</strong> Action sequences, camera movements, dynamic brand content.</p>

<h2>Pika 2.0</h2>

<p>Pika has focused on accessibility and social-media-optimised content, making it ideal for high-volume, short-form video production.</p>

<p><strong>Strengths:</strong></p>
<ul>
<li>Fast generation and iteration</li>
<li>Intuitive editing controls</li>
<li>Good for short-form social content</li>
<li>Accessible pricing for high volume</li>
</ul>

<p><strong>Weaknesses:</strong></p>
<ul>
<li>Lower maximum resolution</li>
<li>Less suitable for premium/cinematic content</li>
<li>Limited duration</li>
</ul>

<p><strong>Best for:</strong> Social media content, rapid prototyping, high-volume production.</p>

<h2>Our Recommendation: Multi-Model Workflows</h2>

<p>No single model dominates every category. Our production pipeline typically uses 2-3 models per project, selecting each for its specific strengths. The key is understanding what each model does best and orchestrating them into a coherent final product.</p>

<p>The AI video landscape is evolving rapidly. By mid-2026, we expect the current generation gap between models to narrow significantly, making multi-model workflows even more important as the differentiator becomes creative direction rather than model capability.</p>`,
  },
  {
    slug: 'building-brand-campaign-with-ai',
    title: 'Building a Brand Campaign with AI',
    excerpt: 'A step-by-step walkthrough of our process for creating premium brand campaigns using AI — from brief to delivery.',
    category: 'Process',
    readTime: '10 min read',
    content: `<p>Every week, we get asked: "What does working with an AI creative agency actually look like?" Here's a detailed walkthrough of our process, from initial brief to final delivery.</p>

<h2>Phase 1: Discovery & Brief (Days 1-2)</h2>

<p>Every project starts the same way traditional agency work does: understanding the brand. We conduct deep-dive sessions covering:</p>

<ul>
<li><strong>Brand DNA:</strong> Values, voice, visual identity, positioning</li>
<li><strong>Campaign objectives:</strong> What does success look like? Awareness? Conversion? Cultural impact?</li>
<li><strong>Audience:</strong> Who are we speaking to? What moves them visually?</li>
<li><strong>References:</strong> What existing visuals resonate? What should we avoid?</li>
<li><strong>Technical requirements:</strong> Formats, dimensions, platforms, asset quantities</li>
</ul>

<p>The output is a comprehensive creative brief that would be recognisable to any traditional agency — because the strategic foundation is identical.</p>

<h2>Phase 2: Concept Development (Days 3-5)</h2>

<p>This is where AI changes the game. Instead of creating 2-3 concept directions on paper, we can prototype 5-10 visual directions as actual generated images. The client sees not a sketch or a mood board, but a near-final representation of what the campaign could look like.</p>

<p>We typically generate 200-500 images during concept development, curating them into 4-5 distinct creative directions. Each direction includes:</p>

<ul>
<li>5-8 sample images showing range and versatility</li>
<li>A written creative rationale</li>
<li>Technical notes on the generation approach</li>
<li>Recommendations for extension across platforms</li>
</ul>

<h2>Phase 3: Production (Days 6-10)</h2>

<p>Once a direction is approved, we move into full production. This involves:</p>

<ul>
<li><strong>Style locking:</strong> Developing the precise prompt architecture and model configuration that delivers the approved aesthetic consistently</li>
<li><strong>Asset generation:</strong> Producing all required campaign assets — hero images, social variants, web banners, print adaptations</li>
<li><strong>Quality control:</strong> Every image undergoes manual review for brand consistency, technical quality, and emotional resonance</li>
<li><strong>Refinement:</strong> Inpainting, compositing, and manual adjustment to achieve pixel-perfect results</li>
</ul>

<h2>Phase 4: Review & Refinement (Days 11-13)</h2>

<p>We present the full campaign to the client in context — showing assets as they'd appear on Instagram, in print, on billboards, on the website. Client feedback drives 1-2 rounds of refinement, which in the AI world can be turned around in hours rather than days.</p>

<h2>Phase 5: Delivery & Support (Day 14)</h2>

<p>Final delivery includes all assets in all required formats, plus:</p>

<ul>
<li>A campaign style guide documenting the AI approach for future consistency</li>
<li>Raw generation files for future adaptation</li>
<li>Recommendations for extending the campaign</li>
</ul>

<h2>The Result</h2>

<p>Two weeks from brief to delivery. A full campaign that would traditionally take 6-8 weeks. At a fraction of the cost, with more creative exploration, more variations, and more flexibility for adaptation.</p>

<p>That's not the future of brand campaigns. That's the present.</p>`,
  },
  {
    slug: 'concept-to-screen-ai-film-production',
    title: 'From Concept to Screen: AI in Film Production',
    excerpt: 'A practical guide to using AI in every stage of the film production pipeline — from storyboarding to final colour grade.',
    category: 'Cinema',
    readTime: '11 min read',
    content: `<p>AI is transforming every stage of the film production pipeline. Whether you're creating a 30-second brand film or a 10-minute short, here's how to integrate AI effectively at each phase.</p>

<h2>Pre-Production: AI-Powered Concepting</h2>

<h3>Storyboarding</h3>

<p>AI image generation has revolutionised storyboarding. Instead of rough sketches, directors can now create photorealistic storyboards that communicate the exact look and feel of each shot. This dramatically reduces miscommunication between creative teams and speeds up the approval process.</p>

<p><strong>Our approach:</strong> We generate 10-15 options per storyboard frame using Midjourney or Flux, then arrange them into an animatic with rough timing. Clients see the film before a single frame is "shot."</p>

<h3>Location Design</h3>

<p>When your locations don't need to exist in reality, the creative possibilities are limitless. We use AI to design and visualise environments that combine real-world reference with impossible elements — a boardroom floating in clouds, a fashion runway on the surface of the moon, a product launch in a bioluminescent cave.</p>

<h3>Character and Wardrobe Design</h3>

<p>AI allows us to prototype character looks and wardrobe options rapidly. We can show a client exactly how their product would look on a character, in a specific environment, with specific lighting — all before committing to any physical production.</p>

<h2>Production: Multi-Model Generation</h2>

<h3>Shot-by-Shot Generation</h3>

<p>Each shot in an AI film requires careful model selection:</p>

<ul>
<li><strong>Establishing shots and landscapes:</strong> Sora excels here, with strong environmental generation and natural camera movements</li>
<li><strong>Close-ups and details:</strong> Midjourney-generated stills animated through Runway or Kling for maximum detail quality</li>
<li><strong>Abstract and transitional sequences:</strong> Runway Gen-3 offers the most creative control for non-literal content</li>
<li><strong>Product shots:</strong> Often best achieved through a combination of traditional 3D rendering and AI enhancement</li>
</ul>

<h3>Maintaining Consistency</h3>

<p>The biggest challenge in AI filmmaking is visual consistency across shots. Our techniques include:</p>

<ul>
<li>Consistent prompt architecture with locked style parameters</li>
<li>Reference image workflows using img2img to maintain character/environment consistency</li>
<li>Colour palette locking during generation</li>
<li>Comprehensive colour grading in post to unify different model outputs</li>
</ul>

<h2>Post-Production: The Human Touch</h2>

<h3>Editing</h3>

<p>AI-generated footage is edited using the same tools and techniques as traditional footage — Premiere Pro, DaVinci Resolve, or Final Cut Pro. The editing process is where human storytelling instinct becomes most important, selecting the strongest takes, building rhythm, and creating emotional arc.</p>

<h3>Colour Grading</h3>

<p>Colour grading is essential for unifying footage from different AI models. We grade in DaVinci Resolve, creating custom LUTs that bring visual consistency to multi-model projects. This is perhaps the single most important post-production step in AI filmmaking.</p>

<h3>Sound Design</h3>

<p>Sound transforms AI visuals from impressive to immersive. We work with professional sound designers who treat AI footage exactly as they would live-action — layering ambience, foley, music, and effects to create a complete sensory experience.</p>

<h2>The Future</h2>

<p>AI film production is still in its early chapters. As models improve in temporal consistency, character persistence, and creative control, the gap between AI-generated and traditionally produced content will continue to narrow. The filmmakers who thrive will be those who master both the technical tools and the timeless craft of visual storytelling.</p>`,
  },
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}
