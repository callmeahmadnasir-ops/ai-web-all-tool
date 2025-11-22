const tools = [
    // --- Video Tools ---
    { name: "Sora", category: "Video", description: "OpenAI's text-to-video model creating realistic scenes.", url: "https://openai.com/sora", image: "https://logo.clearbit.com/openai.com" },
    { name: "Runway Gen-2", category: "Video", description: "Multi-modal AI system for novel video generation.", url: "https://runwayml.com/", image: "https://logo.clearbit.com/runwayml.com" },
    { name: "Synthesia", category: "Video", description: "Create professional AI videos from text in 120+ languages.", url: "https://www.synthesia.io/", image: "https://logo.clearbit.com/synthesia.io" },
    { name: "HeyGen", category: "Video", description: "Create engaging business videos with generative AI avatars.", url: "https://www.heygen.com/", image: "https://logo.clearbit.com/heygen.com" },
    { name: "InVideo AI", category: "Video", description: "Turn text into video with AI-generated stock media.", url: "https://invideo.io/", image: "https://logo.clearbit.com/invideo.io" },
    { name: "Descript", category: "Video", description: "All-in-one video and audio editing, as easy as a doc.", url: "https://www.descript.com/", image: "https://logo.clearbit.com/descript.com" },
    { name: "Wondershare Filmora", category: "Video", description: "Video editor with AI features for creators.", url: "https://filmora.wondershare.com/", image: "https://logo.clearbit.com/wondershare.com" },
    { name: "CapCut", category: "Video", description: "All-in-one video editor with AI magic tools.", url: "https://www.capcut.com/", image: "https://www.google.com/s2/favicons?sz=128&domain=capcut.com" },
    { name: "Opus Clip", category: "Video", description: "Repurpose long videos into shorts with AI.", url: "https://www.opus.pro/", image: "https://logo.clearbit.com/opus.pro" },
    { name: "Lumen5", category: "Video", description: "Turn blog posts into engaging videos automatically.", url: "https://lumen5.com/", image: "https://logo.clearbit.com/lumen5.com" },
    { name: "Pictory", category: "Video", description: "Automatically create short, highly-sharable branded videos.", url: "https://pictory.ai/", image: "https://logo.clearbit.com/pictory.ai" },
    { name: "Kaiber", category: "Video", description: "AI creative lab for animation and video generation.", url: "https://kaiber.ai/", image: "https://logo.clearbit.com/kaiber.ai" },
    { name: "D-ID", category: "Video", description: "Create realistic digital humans from text or audio.", url: "https://www.d-id.com/", image: "https://logo.clearbit.com/d-id.com" },
    { name: "Veed.io", category: "Video", description: "Online video suite for professionals.", url: "https://www.veed.io/", image: "https://logo.clearbit.com/veed.io" },
    { name: "Fliki", category: "Video", description: "Turn text into videos with AI voices.", url: "https://fliki.ai/", image: "https://logo.clearbit.com/fliki.ai" },
    { name: "Steve.ai", category: "Video", description: "AI video maker for social media and marketing.", url: "https://www.steve.ai/", image: "https://logo.clearbit.com/steve.ai" },
    { name: "Colossyan", category: "Video", description: "AI video creator with real actors.", url: "https://www.colossyan.com/", image: "https://logo.clearbit.com/colossyan.com" },
    { name: "Elai.io", category: "Video", description: "Build customized AI videos with a presenter.", url: "https://elai.io/", image: "https://logo.clearbit.com/elai.io" },
    { name: "Hour One", category: "Video", description: "AI video generator for professional use.", url: "https://hourone.ai/", image: "https://logo.clearbit.com/hourone.ai" },
    { name: "DeepBrain AI", category: "Video", description: "AI human video generator.", url: "https://www.deepbrain.io/", image: "https://logo.clearbit.com/deepbrain.io" },
    { name: "Wonder Dynamics", category: "Video", description: "Animate, light, and compose CG characters into live scenes.", url: "https://wonderdynamics.com/", image: "https://logo.clearbit.com/wonderdynamics.com" },
    { name: "Runway Gen-1", category: "Video", description: "Video-to-video generation using AI.", url: "https://runwayml.com/", image: "https://logo.clearbit.com/runwayml.com" },
    { name: "Google Veo", category: "Video", description: "Google's high-definition video generation model.", url: "https://deepmind.google/technologies/veo/", image: "https://logo.clearbit.com/google.com" },
    { name: "Kling AI", category: "Video", description: "High-quality AI video generation model.", url: "https://kling.kuaishou.com/", image: "https://logo.clearbit.com/kuaishou.com" },

    // --- Writing Tools ---
    { name: "ChatGPT", category: "Writing", description: "OpenAI's conversational AI for writing and assistance.", url: "https://chat.openai.com/", image: "https://logo.clearbit.com/openai.com" },
    { name: "Claude 3", category: "Writing", description: "Anthropic's advanced AI assistant for writing and analysis.", url: "https://claude.ai/", image: "https://logo.clearbit.com/anthropic.com" },
    { name: "Jasper", category: "Writing", description: "AI copywriter for marketing teams.", url: "https://www.jasper.ai/", image: "https://logo.clearbit.com/jasper.ai" },
    { name: "Copy.ai", category: "Writing", description: "Generate high-quality copy for marketing and sales.", url: "https://www.copy.ai/", image: "https://logo.clearbit.com/copy.ai" },
    { name: "Grammarly", category: "Writing", description: "AI writing assistant for grammar and tone.", url: "https://www.grammarly.com/", image: "https://logo.clearbit.com/grammarly.com" },
    { name: "Writesonic", category: "Writing", description: "AI writer for SEO blogs and marketing copy.", url: "https://writesonic.com/", image: "https://logo.clearbit.com/writesonic.com" },
    { name: "Rytr", category: "Writing", description: "Affordable AI writing assistant.", url: "https://rytr.me/", image: "https://logo.clearbit.com/rytr.me" },
    { name: "Anyword", category: "Writing", description: "Performance-driven AI writing platform.", url: "https://anyword.com/", image: "https://logo.clearbit.com/anyword.com" },
    { name: "Sudowrite", category: "Writing", description: "AI writing partner for fiction authors.", url: "https://www.sudowrite.com/", image: "https://logo.clearbit.com/sudowrite.com" },
    { name: "Quillbot", category: "Writing", description: "Paraphrasing tool and grammar checker.", url: "https://quillbot.com/", image: "https://logo.clearbit.com/quillbot.com" },
    { name: "Wordtune", category: "Writing", description: "Rewrite and rephrase your writing.", url: "https://www.wordtune.com/", image: "https://logo.clearbit.com/wordtune.com" },
    { name: "Notion AI", category: "Writing", description: "AI integrated directly into your Notion workspace.", url: "https://www.notion.so/product/ai", image: "https://logo.clearbit.com/notion.so" },
    { name: "TextCortex", category: "Writing", description: "AI writing companion for your browser.", url: "https://textcortex.com/", image: "https://logo.clearbit.com/textcortex.com" },
    { name: "Writer", category: "Writing", description: "Enterprise-grade generative AI platform.", url: "https://writer.com/", image: "https://logo.clearbit.com/writer.com" },
    { name: "Frase", category: "Writing", description: "AI for SEO content creation and optimization.", url: "https://www.frase.io/", image: "https://logo.clearbit.com/frase.io" },
    { name: "Surfer SEO", category: "Writing", description: "SEO tool to rank your content.", url: "https://surferseo.com/", image: "https://logo.clearbit.com/surferseo.com" },
    { name: "Simplified", category: "Writing", description: "All-in-one app for content creation.", url: "https://simplified.com/", image: "https://logo.clearbit.com/simplified.com" },
    { name: "LongShot AI", category: "Writing", description: "AI for long-form content creation.", url: "https://www.longshot.ai/", image: "https://logo.clearbit.com/longshot.ai" },
    { name: "Scalenut", category: "Writing", description: "SEO and content marketing platform.", url: "https://www.scalenut.com/", image: "https://logo.clearbit.com/scalenut.com" },
    { name: "Hugging Face", category: "Writing", description: "Community and platform for open-source AI models.", url: "https://huggingface.co/", image: "https://logo.clearbit.com/huggingface.co" },
    { name: "Perplexity AI", category: "Writing", description: "AI-powered answer engine with citations.", url: "https://www.perplexity.ai/", image: "https://logo.clearbit.com/perplexity.ai" },
    { name: "Google Gemini", category: "Writing", description: "Google's most capable AI model.", url: "https://gemini.google.com/", image: "https://logo.clearbit.com/google.com" },
    { name: "Microsoft Copilot", category: "Writing", description: "Your everyday AI companion.", url: "https://copilot.microsoft.com/", image: "https://logo.clearbit.com/microsoft.com" },
    { name: "Grok", category: "Writing", description: "xAI's witty and rebellious AI assistant.", url: "https://x.ai/", image: "https://logo.clearbit.com/x.ai" },
    { name: "Character.ai", category: "Writing", description: "Chat with AI characters.", url: "https://beta.character.ai/", image: "https://logo.clearbit.com/character.ai" },

    // --- Image Tools ---
    { name: "Midjourney", category: "Image", description: "High-quality artistic image generation.", url: "https://www.midjourney.com/", image: "https://logo.clearbit.com/midjourney.com" },
    { name: "DALL·E 3", category: "Image", description: "Create realistic images from natural language.", url: "https://openai.com/dall-e-3", image: "https://logo.clearbit.com/openai.com" },
    { name: "Stable Diffusion", category: "Image", description: "Open-source text-to-image model.", url: "https://stability.ai/", image: "https://www.google.com/s2/favicons?sz=128&domain=stability.ai" },
    { name: "Adobe Firefly", category: "Image", description: "Generative AI for creators by Adobe.", url: "https://firefly.adobe.com/", image: "https://www.google.com/s2/favicons?sz=128&domain=firefly.adobe.com" },
    { name: "Leonardo.ai", category: "Image", description: "Create production-quality visual assets.", url: "https://leonardo.ai/", image: "https://logo.clearbit.com/leonardo.ai" },
    { name: "Canva Magic", category: "Image", description: "AI design tools integrated into Canva.", url: "https://www.canva.com/", image: "https://logo.clearbit.com/canva.com" },
    { name: "Bing Image Creator", category: "Image", description: "Create images from words with AI.", url: "https://www.bing.com/images/create", image: "https://logo.clearbit.com/bing.com" },
    { name: "NightCafe", category: "Image", description: "AI art generator community.", url: "https://creator.nightcafe.studio/", image: "https://logo.clearbit.com/nightcafe.studio" },
    { name: "DreamStudio", category: "Image", description: "Interface for Stable Diffusion.", url: "https://beta.dreamstudio.ai/", image: "https://www.google.com/s2/favicons?sz=128&domain=beta.dreamstudio.ai" },
    { name: "Artbreeder", category: "Image", description: "Collaborative AI art tool.", url: "https://www.artbreeder.com/", image: "https://logo.clearbit.com/artbreeder.com" },
    { name: "DeepAI", category: "Image", description: "AI tools for creativity.", url: "https://deepai.org/", image: "https://logo.clearbit.com/deepai.org" },
    { name: "Fotor", category: "Image", description: "Online photo editor with AI tools.", url: "https://www.fotor.com/", image: "https://logo.clearbit.com/fotor.com" },
    { name: "Looka", category: "Image", description: "AI logo maker.", url: "https://looka.com/", image: "https://logo.clearbit.com/looka.com" },
    { name: "Clipdrop", category: "Image", description: "Ecosystem of AI creator apps.", url: "https://clipdrop.co/", image: "https://logo.clearbit.com/clipdrop.co" },
    { name: "PhotoRoom", category: "Image", description: "Remove backgrounds and create product photos.", url: "https://www.photoroom.com/", image: "https://logo.clearbit.com/photoroom.com" },
    { name: "Remove.bg", category: "Image", description: "Remove image backgrounds automatically.", url: "https://www.remove.bg/", image: "https://logo.clearbit.com/remove.bg" },
    { name: "Upscale.media", category: "Image", description: "AI image upscaler.", url: "https://www.upscale.media/", image: "https://logo.clearbit.com/upscale.media" },
    { name: "WatermarkRemover", category: "Image", description: "Remove watermarks from images.", url: "https://www.watermarkremover.io/", image: "https://logo.clearbit.com/watermarkremover.io" },
    { name: "Cleanup.pictures", category: "Image", description: "Remove objects from photos.", url: "https://cleanup.pictures/", image: "https://logo.clearbit.com/cleanup.pictures" },
    { name: "Playground AI", category: "Image", description: "Free-to-use online AI image creator.", url: "https://playgroundai.com/", image: "https://logo.clearbit.com/playgroundai.com" },
    { name: "BlueWillow", category: "Image", description: "AI artwork generator.", url: "https://www.bluewillow.ai/", image: "https://www.google.com/s2/favicons?sz=128&domain=bluewillow.ai" },
    { name: "Civitai", category: "Image", description: "Model-sharing hub for Stable Diffusion.", url: "https://civitai.com/", image: "https://logo.clearbit.com/civitai.com" },
    { name: "Ideogram", category: "Image", description: "Advanced text-to-image generation.", url: "https://ideogram.ai/", image: "https://logo.clearbit.com/ideogram.ai" },
    { name: "Krea AI", category: "Image", description: "Real-time AI generation and upscaling.", url: "https://www.krea.ai/", image: "https://logo.clearbit.com/krea.ai" },

    // --- Coding Tools ---
    { name: "GitHub Copilot", category: "Coding", description: "AI pair programmer.", url: "https://github.com/features/copilot", image: "https://logo.clearbit.com/github.com" },
    { name: "Cursor", category: "Coding", description: "AI-first code editor.", url: "https://cursor.sh/", image: "https://www.google.com/s2/favicons?sz=128&domain=cursor.sh" },
    { name: "Tabnine", category: "Coding", description: "AI code completion assistant.", url: "https://www.tabnine.com/", image: "https://logo.clearbit.com/tabnine.com" },
    { name: "Amazon CodeWhisperer", category: "Coding", description: "AI coding companion by AWS.", url: "https://aws.amazon.com/codewhisperer/", image: "https://logo.clearbit.com/amazon.com" },
    { name: "Replit AI", category: "Coding", description: "AI coding features in Replit.", url: "https://replit.com/ai", image: "https://logo.clearbit.com/replit.com" },
    { name: "CodiumAI", category: "Coding", description: "AI test generation and code analysis.", url: "https://www.codium.ai/", image: "https://logo.clearbit.com/codium.ai" },
    { name: "Blackbox AI", category: "Coding", description: "AI coding assistant.", url: "https://www.blackbox.ai/", image: "https://logo.clearbit.com/blackbox.ai" },
    { name: "Codeium", category: "Coding", description: "Free AI code completion.", url: "https://codeium.com/", image: "https://www.google.com/s2/favicons?sz=128&domain=codeium.com" },
    { name: "AskCodi", category: "Coding", description: "AI coding assistant for developers.", url: "https://www.askcodi.com/", image: "https://logo.clearbit.com/askcodi.com" },
    { name: "Sourcegraph Cody", category: "Coding", description: "AI that knows your entire codebase.", url: "https://sourcegraph.com/cody", image: "https://logo.clearbit.com/sourcegraph.com" },
    { name: "Mutable.ai", category: "Coding", description: "AI-accelerated software development.", url: "https://mutable.ai/", image: "https://logo.clearbit.com/mutable.ai" },
    { name: "CodeGeeX", category: "Coding", description: "Multilingual code generation model.", url: "https://codegeex.cn/", image: "https://www.google.com/s2/favicons?sz=128&domain=codegeex.cn" },
    { name: "Bito", category: "Coding", description: "AI assistant for developers.", url: "https://bito.ai/", image: "https://logo.clearbit.com/bito.ai" },
    { name: "Mintlify", category: "Coding", description: "AI powered documentation.", url: "https://mintlify.com/", image: "https://logo.clearbit.com/mintlify.com" },
    { name: "Figstack", category: "Coding", description: "Explain code in any language.", url: "https://www.figstack.com/", image: "https://logo.clearbit.com/figstack.com" },
    { name: "Adrenaline", category: "Coding", description: "Debug code with AI.", url: "https://useadrenaline.com/", image: "https://www.google.com/s2/favicons?sz=128&domain=useadrenaline.com" },
    { name: "Codesnippets", category: "Coding", description: "AI code generation library.", url: "https://codesnippets.ai/", image: "https://logo.clearbit.com/codesnippets.ai" },
    { name: "Refact.ai", category: "Coding", description: "AI coding assistant.", url: "https://refact.ai/", image: "https://logo.clearbit.com/refact.ai" },
    { name: "Pieces", category: "Coding", description: "AI snippet manager.", url: "https://pieces.app/", image: "https://logo.clearbit.com/pieces.app" },
    { name: "Devin", category: "Coding", description: "First fully autonomous AI software engineer.", url: "https://www.cognition-labs.com/introducing-devin", image: "https://logo.clearbit.com/cognition-labs.com" },
    { name: "Lovable", category: "Coding", description: "Build full-stack apps with AI.", url: "https://lovable.dev/", image: "https://www.google.com/s2/favicons?sz=128&domain=lovable.dev" },
    { name: "Bolt.new", category: "Coding", description: "Prompt to full-stack web app.", url: "https://bolt.new/", image: "https://logo.clearbit.com/bolt.new" },
    { name: "V0.dev", category: "Coding", description: "Generate UI with AI.", url: "https://v0.dev/", image: "https://logo.clearbit.com/vercel.com" },
    { name: "Google Project IDX", category: "Coding", description: "AI-assisted workspace.", url: "https://idx.google.com/", image: "https://logo.clearbit.com/google.com" },
    { name: "StackBlitz", category: "Coding", description: "Online IDE with AI features.", url: "https://stackblitz.com/", image: "https://logo.clearbit.com/stackblitz.com" },
    { name: "Google Antigravity", category: "Coding", description: "AI coding assistant with Antigravity.", url: "https://antigravity.google/", image: "https://logo.clearbit.com/google.com" },
    { name: "Google Gemini", category: "Coding", description: "Google's most capable AI model for coding.", url: "https://gemini.google.com/", image: "https://logo.clearbit.com/google.com" },

    // --- Voice Tools ---
    { name: "ElevenLabs", category: "Voice", description: "Realistic AI voice generator.", url: "https://elevenlabs.io/", image: "https://logo.clearbit.com/elevenlabs.io" },
    { name: "Murf.ai", category: "Voice", description: "AI voice generator for creators.", url: "https://murf.ai/", image: "https://logo.clearbit.com/murf.ai" },
    { name: "Suno", category: "Voice", description: "Make music with AI.", url: "https://suno.com/", image: "https://logo.clearbit.com/suno.com" },
    { name: "Udio", category: "Voice", description: "Create music from text.", url: "https://www.udio.com/", image: "https://logo.clearbit.com/udio.com" },
    { name: "Lovo", category: "Voice", description: "AI voice generator and text to speech.", url: "https://lovo.ai/", image: "https://logo.clearbit.com/lovo.ai" },
    { name: "Speechify", category: "Voice", description: "Text to speech reader.", url: "https://speechify.com/", image: "https://logo.clearbit.com/speechify.com" },
    { name: "Otter.ai", category: "Voice", description: "AI meeting notes and transcription.", url: "https://otter.ai/", image: "https://logo.clearbit.com/otter.ai" },
    { name: "Fireflies.ai", category: "Voice", description: "Automate meeting notes.", url: "https://fireflies.ai/", image: "https://logo.clearbit.com/fireflies.ai" },
    { name: "Krisp", category: "Voice", description: "AI noise cancellation.", url: "https://krisp.ai/", image: "https://logo.clearbit.com/krisp.ai" },
    { name: "Cleanvoice", category: "Voice", description: "Remove filler words from audio.", url: "https://cleanvoice.ai/", image: "https://logo.clearbit.com/cleanvoice.ai" },
    { name: "Podcastle", category: "Voice", description: "AI audio recording and editing.", url: "https://podcastle.ai/", image: "https://logo.clearbit.com/podcastle.ai" },
    { name: "Soundraw", category: "Voice", description: "AI music generator.", url: "https://soundraw.io/", image: "https://logo.clearbit.com/soundraw.io" },
    { name: "Beatoven.ai", category: "Voice", description: "Royalty-free AI music.", url: "https://www.beatoven.ai/", image: "https://logo.clearbit.com/beatoven.ai" },
    { name: "Mubert", category: "Voice", description: "Generative music for content creators.", url: "https://mubert.com/", image: "https://logo.clearbit.com/mubert.com" },
    { name: "AIVA", category: "Voice", description: "AI music composition.", url: "https://www.aiva.ai/", image: "https://logo.clearbit.com/aiva.ai" },
    { name: "Resemble AI", category: "Voice", description: "Generate realistic AI voices.", url: "https://www.resemble.ai/", image: "https://logo.clearbit.com/resemble.ai" },
    { name: "Play.ht", category: "Voice", description: "AI text to speech generator.", url: "https://play.ht/", image: "https://logo.clearbit.com/play.ht" },
    { name: "WellSaid Labs", category: "Voice", description: "Top-rated AI voice generator.", url: "https://wellsaidlabs.com/", image: "https://logo.clearbit.com/wellsaidlabs.com" },
    { name: "Listnr", category: "Voice", description: "AI voice generator with 900+ voices.", url: "https://www.listnr.tech/", image: "https://logo.clearbit.com/listnr.tech" },
    { name: "Replica Studios", category: "Voice", description: "AI voice actors for games and film.", url: "https://replicastudios.com/", image: "https://logo.clearbit.com/replicastudios.com" },
    { name: "Altered.ai", category: "Voice", description: "Professional AI voice changer.", url: "https://www.altered.ai/", image: "https://logo.clearbit.com/altered.ai" },

    // --- Productivity/Other ---
    { name: "Zapier", category: "Coding", description: "Automate workflows with AI.", url: "https://zapier.com/", image: "https://logo.clearbit.com/zapier.com" },
    { name: "Notion", category: "Writing", description: "Connected workspace with AI.", url: "https://www.notion.so/", image: "https://logo.clearbit.com/notion.so" },
    { name: "ClickUp", category: "Writing", description: "All-in-one productivity platform.", url: "https://clickup.com/", image: "https://logo.clearbit.com/clickup.com" },
    { name: "Monday.com", category: "Writing", description: "Work OS with AI features.", url: "https://monday.com/", image: "https://logo.clearbit.com/monday.com" },
    { name: "Asana", category: "Writing", description: "Work management with AI.", url: "https://asana.com/", image: "https://logo.clearbit.com/asana.com" },
    { name: "Trello", category: "Writing", description: "Project management with AI.", url: "https://trello.com/", image: "https://logo.clearbit.com/trello.com" },
    { name: "Slack", category: "Writing", description: "Communication platform with AI.", url: "https://slack.com/", image: "https://logo.clearbit.com/slack.com" },
    { name: "Zoom", category: "Video", description: "Video conferencing with AI companion.", url: "https://zoom.us/", image: "https://logo.clearbit.com/zoom.us" },
    { name: "Beautiful.ai", category: "Image", description: "AI presentation maker.", url: "https://www.beautiful.ai/", image: "https://logo.clearbit.com/beautiful.ai" },
    { name: "Gamma", category: "Image", description: "Generate presentations with AI.", url: "https://gamma.app/", image: "https://logo.clearbit.com/gamma.app" },
    { name: "Tome", category: "Image", description: "AI storytelling format.", url: "https://tome.app/", image: "https://logo.clearbit.com/tome.app" },
    { name: "SlidesAI", category: "Image", description: "Create slides from text.", url: "https://www.slidesai.io/", image: "https://logo.clearbit.com/slidesai.io" },
    { name: "Synthesys", category: "Video", description: "AI virtual media platform.", url: "https://synthesys.io/", image: "https://logo.clearbit.com/synthesys.io" },
    { name: "DeepL", category: "Writing", description: "Accurate AI translator.", url: "https://www.deepl.com/", image: "https://logo.clearbit.com/deepl.com" },
    { name: "Mem", category: "Writing", description: "AI-powered workspace.", url: "https://mem.ai/", image: "https://logo.clearbit.com/mem.ai" },
    { name: "Taskade", category: "Writing", description: "AI productivity platform.", url: "https://www.taskade.com/", image: "https://logo.clearbit.com/taskade.com" },
    { name: "Motion", category: "Writing", description: "AI project manager.", url: "https://www.usemotion.com/", image: "https://logo.clearbit.com/usemotion.com" },
    { name: "Reclaim.ai", category: "Writing", description: "AI scheduling app.", url: "https://reclaim.ai/", image: "https://logo.clearbit.com/reclaim.ai" },
    { name: "Clockwise", category: "Writing", description: "AI calendar optimization.", url: "https://www.getclockwise.com/", image: "https://logo.clearbit.com/getclockwise.com" },
    { name: "Goblin Tools", category: "Writing", description: "AI tools for neurodivergent people.", url: "https://goblin.tools/", image: "https://www.google.com/s2/favicons?sz=128&domain=goblin.tools" }
];

const toolsGrid = document.getElementById('toolsGrid');
const searchInput = document.getElementById('searchInput');
const categoryBtns = document.querySelectorAll('.category-btn');
const noResults = document.getElementById('noResults');

let currentCategory = 'all';
let searchQuery = '';

function renderTools() {
    toolsGrid.innerHTML = '';

    const filteredTools = tools.filter(tool => {
        const matchesCategory = currentCategory === 'all' || tool.category === currentCategory;
        const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            tool.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (filteredTools.length === 0) {
        noResults.classList.remove('hidden');
    } else {
        noResults.classList.add('hidden');
        filteredTools.forEach(tool => {
            const card = document.createElement('a');
            card.href = tool.url;
            card.target = "_blank";
            card.className = 'tool-card';

            card.innerHTML = `
                <div class="tool-image-container">
                    <img src="${tool.image}" alt="${tool.name}" class="tool-image" onerror="this.style.display='none'; this.nextElementSibling.style.display='block'">
                    <i class="fa-solid fa-robot tool-placeholder-icon" style="display: none;"></i>
                </div>
                <div class="tool-content">
                    <div class="tool-header">
                        <h3 class="tool-title">${tool.name}</h3>
                        <span class="tool-category">${tool.category}</span>
                    </div>
                    <p class="tool-description">${tool.description}</p>
                    <div class="tool-footer">
                        <span class="visit-btn">Visit Website <i class="fa-solid fa-arrow-up-right-from-square"></i></span>
                    </div>
                </div>
            `;

            toolsGrid.appendChild(card);
        });
    }
}

// Event Listeners
searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderTools();
});

categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active state
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update filter
        currentCategory = btn.dataset.category;
        renderTools();
    });
});

// Home button functionality
const homeBtn = document.getElementById('homeBtn');
if (homeBtn) {
    homeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        // Reset search
        searchInput.value = '';
        searchQuery = '';
        // Reset category to 'all'
        currentCategory = 'all';
        // Update active button
        categoryBtns.forEach(b => b.classList.remove('active'));
        const allBtn = document.querySelector('[data-category="all"]');
        if (allBtn) allBtn.classList.add('active');
        // Re-render
        renderTools();
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Initial Render
renderTools();
