import Link from "next/link"
import {
  ChevronRight,
  Terminal,
  ExternalLink,
  ArrowLeft,
} from "lucide-react"

export default function InteractiveWebPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-teal-600 to-teal-700 text-white">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <Link
                href="/"
                className="inline-flex items-center text-teal-100 hover:text-white mb-4 transition-colors"
              >
                <ArrowLeft className="mr-2" size={18} />
                Back to CV Home
              </Link>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                Interactive Educational Engines & Web Apps
              </h1>
              <p className="text-lg text-teal-100 max-w-3xl">
                A curated suite of modular HTML educational games, evaluative quizzes, and algorithmic calculators developed by Dr. Essa Mohamed Rafique. Interactive web pages form the mainstay of online education for which he won the MacArthur Award for two consecutive years in the 1990s.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <section className="mb-16">
          <div className="flex items-center mb-6">
            <Terminal className="mr-2 text-teal-600" size={28} />
            <h2 className="text-3xl font-bold text-gray-800 border-b border-gray-200 pb-2 flex-grow">
              Over 50 Interactive Web Modules
            </h2>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <p className="text-lg text-gray-700 mb-8">
              Browse the complete collection of freeware educational tools, quizzes, games, and clinical calculators. Each module opens in a new tab.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {interactiveWebPages.map((page, index) => (
                <div
                  key={index}
                  className="border rounded-lg overflow-hidden shadow-md transition-transform hover:shadow-lg hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div className="p-5">
                    <span className="inline-block px-2 py-1 bg-teal-50 text-teal-700 text-xs font-semibold rounded mb-2">
                      {page.category}
                    </span>
                    <h3 className="text-lg font-bold text-teal-800 mb-2">{page.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{page.description}</p>
                  </div>
                  <div className="px-5 pb-5 pt-0">
                    <a
                      href={page.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm font-medium text-teal-600 hover:text-teal-800"
                    >
                      Launch Web Module <ExternalLink className="ml-1" size={14} />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/"
                className="inline-flex items-center bg-teal-600 text-white px-6 py-2 rounded-md hover:bg-teal-700 transition-colors"
              >
                <ArrowLeft className="mr-2" size={16} />
                Return to CV Home
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-teal-800 text-white py-6">
        <div className="container mx-auto px-4 text-center text-teal-200">
          <p>No &copy; Made in {new Date().getFullYear()} with &#10084; by Rafique using Creative Commons (CC) license for the world to copy and learn.</p>
        </div>
      </footer>
    </div>
  )
}

const interactiveWebPages = [
  { title: "COVID Memory Game", category: "Game Engine", description: "Micro-cognitive memory puzzle web app for virus structural identification.", url: "/web/12-covid-memory.html" },
  { title: "Attributes Match", category: "Attributes of God", description: "Drag and Drop Match game to learn the 99 beautiful names of Allah in English.", url: "/web/attributes-match.html" },
  { title: "Attributes in Tamil", category: "Attributes of God", description: "Drag and Drop Match game to learn the 99 beautiful names of Allah in Tamil.", url: "/web/tamil-attributes.html" },
  { title: "Alibaba Game", category: "Interactive App", description: "Engaging web-based interactive entertainment module.", url: "/web/alibaba-game.html" },
  { title: "Animals Quiz", category: "Educational Quiz", description: "Educational taxonomy and natural science quiz module.", url: "/web/animals-quiz.html" },
  { title: "Arabic Cases", category: "Arabic Grammar", description: "Teaches Cases of Arabic Nouns with a quiz module.", url: "/web/arabic-cases.html" },
  { title: "Arabic Idafah I", category: "Arabic Grammar", description: "interactive dropdown challenge in Arabic possessive construct", url: "/web/arabic-idafah-i.html" },
  { title: "Arabic Idafah II", category: "Arabic Grammar", description: "Drag-and-drop puzzle that trains you to instantly flip possession and owner", url: "/web/arabic-idafah-ii.html" },
  { title: "Arabic Idafah III", category: "Arabic Grammar", description: "Case Ending, Fill in the Blank Selector that teaches everyday phrases", url: "/web/arabic-idafah-iii.html" },
  { title: "Arabic Irab", category: "Arabic Grammar", description: "Case Ending, Choose from the three case endings for 50 sentences", url: "/web/irab.html" }, 
  { title: "Arabic Pronouns", category: "Language Tool", description: "Interactive pronoun-learning exercise by clicking the right card.", url: "/web/arabic-pronouns.html" },
  { title: "Arabic Quiz", category: "Language Tool", description: "Interactive linguistic quiz engine for Arabic language learners.", url: "/web/arabic-quiz.html" },
  { title: "Arabic Wordfind", category: "Language Tool", description: "Find Quranic Arabic words in a grid by tapping or dragging.", url: "/web/arabic-wordfind.html" },
  { title: "Arabic Word Sort", category: "Arabic Singular-Dual-Plural", description: "Learning Game on Singular, Dual, and Plural forms in Arabic", url: "/web/sing-dual-ii.html" },
  { title: "Arabic Animals Quiz", category: "Language Tool", description: "Arabic animal and bird names in a fun, interactive drag-and-match quiz.", url: "/web/arabic-animals-birds.html" },
  { title: "Arkans of Salah", category: "Salah Learner & Quiz", description: "Interactive page on 14 Arkans of Salah and its quiz.", url: "/web/arkans-salah.html" },
  { title: "ASCII Logo Generator", category: "Developer Tool", description: "Text-based visual design utility and branding component.", url: "/web/ascii-logo.html" },
  { title: "Bible Quiz", category: "Interfaith Module", description: "Comparative theological and scriptural knowledge quiz framework.", url: "/web/bible-quiz.html" },
  { title: "Birds Quiz", category: "Educational Quiz", description: "Ornithological educational engagement tool.", url: "/web/birds-quiz.html" },
  { title: "Canary GORAP", category: "Dawah Dialogue", description: "Teaches GORAP method of Dawah in a fun interactive way.", url: "/web/canary-gorap.html" },
  { title: "Capital Quiz", category: "Geography", description: "Global capitals interactive knowledge testing application.", url: "/web/capital-quiz.html" },
  { title: "CLCP Rival Quiz", category: "Community Life Competence Process", description: "Quiz rivalry with a Bot on CLCP.", url: "/web/clcp-rival-quiz.html" },
  { title: "Dictation Test", category: "English Language", description: "Interactive English Language comprehension test.", url: "/web/dictation-test.html" },
  { title: "Endocrine Match Quiz", category: "Medical Training", description: "Interactive clinical matching engine for endocrine systems.", url: "/web/endocrine-match-quiz.html" },
  { title: "Flowers Quiz", category: "Educational Quiz", description: "Botanical identification and interactive flora learning quiz.", url: "/web/flowers-quiz.html" },
  { title: "Fruits Quiz", category: "Educational Quiz", description: "Nutrition and botanical classification assessment tool.", url: "/web/fruits-quiz.html" },
  { title: "Graph Using PlotLy", category: "Interactive Demo", description: "Three different graph types used in one grid.", url: "/web/graph-plotly.html" },
  { title: "Guess Symbol", category: "Interactive Game", description: "Pattern and icon recognition cognitive exercise engine.", url: "/web/guess-symbol.html" },
  { title: "40 Hadith of Nawawi", category: "Islamic Studies", description: "Test your knowledge of the forty Hadiths of Imam Nawawi.", url: "/web/hadith-40.html" },
  { title: "Fidyah & Kaffarah", category: "Islamic Calculator", description: "A practical social assistance calculator running algorithmic loops.", url: "/web/fidyah.html" },
  { title: "Polishing the Heart", category: "Purity Visualizer", description: "Tazkiyah Visualizer & Daily Sunnah Tracker.", url: "/web/heart-tazkiyah.html" },
  { title: "Home Office Quiz", category: "Productivity", description: "Workspace safety and protocol evaluation checklist tool.", url: "/web/home-office-quiz.html" },
  { title: "Hink-Pink-Arabic", category: "Language-Vocabulary", description: "Arabic phrases of two rhyming words, shown as a fun-riddle.", url: "/web/hink-pink-arabic.html" },
  { title: "Islam Match", category: "Islamic Studies", description: "Interactive card-matching educational engine for core Islamic principles.", url: "/web/islam-match.html" },
  { title: "Islamic Months Quiz", category: "Islamic Studies", description: "Hijri calendar and sacred milestone assessment module.", url: "/web/islamic-months-quiz.html" },
  { title: "Islamophobia Quiz", category: "Social Awareness", description: "Educational module addressing misconceptions and promoting dialogue.", url: "/web/islamophobia-quiz.html" },
  { title: "KBC Game Engine", category: "Interactive Trivia", description: "Game show style dynamic knowledge testing web application.", url: "/web/kbc.html" },
  { title: "KY English Quiz", category: "Language Tool", description: "Comprehensive English proficiency diagnostic module.", url: "/web/ky-english-quiz.html" },
  { title: "KY Faman-Liman Match", category: "Language Tool", description: "Master the two high-frequency particles فَمَنْ and لِمَنْ", url: "/web/ky-faman-liman.html" },
  { title: "KY FAQ-English", category: "Knowledge Sharing", description: "Interactive page in English with answers to questions on KY Family Trust", url: "/web/ky-faq.html" },
  { title: "KY FAQ-Malayalam", category: "Knowledge Sharing", description: "Interactive page in Malayalam with answers to questions on KY Family Trust", url: "/web/ky-faqm.html" },
  { title: "KY Gen Choice", category: "Decision Engine", description: "Interactive generational choice selection framework.", url: "/web/ky-gen-choice.html" },
  { title: "KY Islam Basics", category: "Islamic Studies", description: "Foundational teachings and core creed education engine.", url: "/web/ky-islam-basics.html" },
  { title: "KY Islam Easy Quiz", category: "Islamic Studies", description: "Accessible beginner quiz module for Islamic knowledge.", url: "/web/ky-islam-easy-quiz.html" },
  { title: "KY Trees (K)", category: "Knowledge Tree", description: "Hierarchical concept visualization and branching tree engine.", url: "/web/ky-k-trees.html" },
  { title: "KY Khan Trees", category: "Knowledge Tree", description: "Structured topical node tree navigation architecture.", url: "/web/ky-khan-trees.html" },
  { title: "KY News Scroll", category: "Dynamic Feed", description: "Real-time news ticker and content broadcast display script.", url: "/web/ky-news-scroll.html" },
  { title: "KY General Quiz", category: "Assessment", description: "Multi-disciplinary general knowledge quiz component.", url: "/web/ky-quiz.html" },
  { title: "KY Stats", category: "Data Analytics", description: "Statistical dashboard and interactive metric evaluator.", url: "/web/ky-stats.html" },
  { title: "KY Takaful Details", category: "Islamic Finance", description: "Cooperative insurance structural breakdown and calculation module.", url: "/web/ky-takaful-details.html" },
  { title: "KY Trees (Y)", category: "Knowledge Tree", description: "Alternative branching concept mapping visualization app.", url: "/web/ky-y-trees.html" },
  { title: "KY Xmas Dreams", category: "Interactive Xmas Explorer", description: "To think about the Truth of Xmas and its celebrations.", url: "/web/xmas-dreams.html" },
  { title: "Life Choices", category: "Spiritual Cleansing", description: "Interactive quiz that cleanses the soul by training on life-choices", url: "/web/life-choices-quiz.html" },
  { title: "Linear Regression - ML", category: "Interactive ML Training", description: "Interactive graph which trains the straight line to best fit a set of data points", url: "/web/linear-regression.html" },
  { title: "Loan Outcomes Quiz", category: "Islamic Studies", description: "Explore the Fiqh of Loans, its ruling, evidence from Quran & Sunnah, and play its quiz.", url: "/web/islam-loan.html" },
  { title: "Match Islamic Terms", category: "Matching Quiz", description: "A Beginner's minimalist matching quiz of Islamic terms.", url: "/web/match-islamic-terms.html" },
  { title: "Medical Quotes", category: "Medical Insights & Aphorisms", description: "Renders collection of Medical Quotes.", url: "/web/medical-quotes.html" }, 
  { title: "Missions of Prophets", category: "Interactive Quiz", description: "Play this bilingual quiz on the missions of 25 prophets.", url: "/web/prophets-mission-quiz.html" },
  { title: "For All Moms", category: "Animative Blog", description: "A compendium of duas to all Moms, who have passed away.", url: "/web/ummi.html" },
  { title: "NCD Estimator", category: "Clinical Calculator", description: "Non-communicable disease risk quantification utility.", url: "/web/ncd-estimator.html" },
  { title: "Number Trick", category: "Interactive Game", description: "Algorithmic logic puzzle and mathematical engagement tool.", url: "/web/number-trick.html" },
  { title: "One-Two-Many", category: "Arabic Singular-Dual-Plural", description: "Interactive quiz on Singular, Dual, and Plural forms in Arabic", url: "/web/sing-dual-i.html" },
  { title: "Qawaid COVID", category: "Public Health", description: "Rule-based public health guidance engine during pandemic parameters.", url: "/web/qawaid-covid.html" },
  { title: "114 Surah Quest", category: "Quran Surah Names", description: "Master all 114 Surahs Names, and their translations.", url: "/web/surah-quest.html" }, 
  { title: "Takaful Quiz", category: "Islamic Finance", description: "Testing engine covering Islamic cooperative financial systems.", url: "/web/takaful-quiz.html" },
  { title: "Top 10 Quranic Surahs", category: "Surah Recitation", description: "Listen to Top 10 of Sheikh Mahmoud Khalil Al-Husary (رحمه الله).", url: "/web/top-ten-quran.html" },
  { title: "TMC HLA-Disease Game", category: "HLA Matching Game", description: "Match each HLA allele with its associated disease(s).", url: "/web/tmc-hla-disease.html" }, 
  { title: "TMC Medical", category: "Medical Signs Quiz", description: "Quiz of clincial signs of ten medical sub specialities.", url: "/web/tmc-medical.html" }, 
  { title: "TMC Surgery", category: "Surgical Signs Quiz", description: "Quiz of Abdomen, Breast, Thyroid, Neck, and Vascular Surgery.", url: "/web/tmc-surgical.html" }, 
  { title: "Travel Quiz", category: "Interactive Module", description: "Geography and international travel safety quiz application.", url: "/web/travel-quiz.html" },
  { title: "Vegetables Quiz", category: "Educational Quiz", description: "Nutritional science and dietary identification quiz module.", url: "/web/vegetables-quiz.html" },
  { title: "WHO COVID Quiz", category: "Public Health", description: "Global health guideline validation and trivia module.", url: "/web/who-covid-quiz.html" },
  { title: "Zapping Alert Quiz", category: "Assessment", description: "Interactive testing framework on IT programing languages.", url: "/web/alert-quiz.html" },
]
