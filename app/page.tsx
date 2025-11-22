"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Heart, BookOpen, Star, TrendingUp, BookMarked, Search, Filter, Info } from "lucide-react"

interface Book {
  id: string
  title: string
  author: string
  year: number
  rating: number
  description: string
  fullDescription: string
  genre: string
  isFavorite: boolean
  imageUrl: string
}

const booksData: Book[] = [
  {
    id: "1",
    title: "Дюна",
    author: "Фрэнк Герберт",
    year: 1965,
    rating: 4.8,
    description: "Эпическая сага о пустынной планете Арракис и борьбе за контроль над специей.",
    fullDescription: "«Дюна» — это эпическая научно-фантастическая сага, действие которой происходит на пустынной планете Арракис, единственном источнике самой ценной субстанции во вселенной — специи меланж. История следует за Полом Атрейдесом, молодым аристократом, чья семья получает управление Арракисом от императора. Однако это назначение оказывается ловушкой, устроенной врагами семьи — могущественным домом Харконненов. Роман исследует темы политики, религии, экологии и человеческой природы в сложном мире, где вода дороже золота, а песчаные черви размером с горы правят пустыней. Пол должен выжить в суровых условиях планеты, понять культуру местных жителей фрименов и раскрыть свой скрытый потенциал, предсказанный пророчеством. Роман получил премии Хьюго и Небьюла и считается одним из величайших произведений научной фантастики.",
    genre: "Космическая опера",
    isFavorite: true,
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780441013593-L.jpg"
  },
  {
    id: "2",
    title: "Основание",
    author: "Айзек Азимов",
    year: 1951,
    rating: 4.7,
    description: "История падения Галактической Империи и попыток сократить период варварства.",
    fullDescription: "«Основание» — первая книга знаменитой серии Айзека Азимова, рассказывающая о падении Галактической Империи, которая существовала двенадцать тысяч лет и объединяла миллионы миров. Психоисторик Гэри Селдон разработал математическую науку, способную предсказывать будущее больших масс людей. Он предвидит неизбежный крах Империи и создает два Фонда для сохранения знаний и сокращения периода варварства с тридцати тысяч до одной тысячи лет. Первый Фонд, расположенный на отдаленной планете Терминус, должен стать ядром новой империи. Роман исследует идеи о предсказуемости истории, силе науки в сохранении цивилизации и цикличности подъема и падения великих держав. Книга получила специальную премию Хьюго как лучшая серия всех времен.",
    genre: "Социальная фантастика",
    isFavorite: true,
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780553293357-L.jpg"
  },
  {
    id: "3",
    title: "Гиперион",
    author: "Дэн Симмонс",
    year: 1989,
    rating: 4.6,
    description: "Семь паломников отправляются к таинственным Гробницам Времени на планете Гиперион.",
    fullDescription: "«Гиперион» — первый роман тетралогии, действие которого происходит за 700 лет до падения человечества. Семь паломников отправляются в последнее паломничество к таинственным Гробницам Времени на планете Гиперион, где обитает ужасное существо Шрайк, способное убивать людей самыми жестокими способами. Каждый паломник рассказывает свою историю, раскрывая сложную вселенную, где человечество рассеялось по галактике через порталы, а искусственный интеллект создал свою цивилизацию и исчез. Паломники связаны с планетой Гиперион и загадочным божеством, известным как Шрайк. Роман написан в стиле «Кентерберийских рассказов» Чосера и исследует темы любви, потери, веры и смысла человеческого существования. Получил премию Хьюго.",
    genre: "Космическая опера",
    isFavorite: false,
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780553283686-L.jpg"
  },
  {
    id: "4",
    title: "Нейромант",
    author: "Уильям Гибсон",
    year: 1984,
    rating: 4.5,
    description: "Классика киберпанка о хакере Кейсе и его путешествии в киберпространство.",
    fullDescription: "«Нейромант» — дебютный роман Уильяма Гибсона, который определил жанр киберпанк и ввел термин «киберпространство». История следует за Кейсом, бывшим хакером-ковбоем, который был наказан за попытку украсть у работодателей и теперь не может войти в киберпространство из-за повреждения нервной системы. Ему предлагают шанс вернуться, если он выполнит опасную миссию для таинственного работодателя. Кейс должен проникнуть в защищенную систему искусственного интеллекта, который может быть связан с исчезновением его предшественника. Роман исследует темы искусственного интеллекта, виртуальной реальности, корпоративной власти и границ между человеком и машиной. Действие происходит в антиутопическом будущем, где технологии и человеческая природа переплетаются. Получил премии Хьюго, Небьюла и Филипа К. Дика.",
    genre: "Киберпанк",
    isFavorite: true,
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780441569595-L.jpg"
  },
  {
    id: "6",
    title: "1984",
    author: "Джордж Оруэлл",
    year: 1949,
    rating: 4.9,
    description: "Антиутопия о тоталитарном обществе под контролем Большого Брата.",
    fullDescription: "«1984» — антиутопический роман Джорджа Оруэлла, действие которого происходит в тоталитарном государстве Океания, где правит Партия во главе с Большим Братом. Уинстон Смит, работник Министерства Правды, который переписывает историю в угоду партии, начинает сомневаться в системе и тайно ведет дневник. Он влюбляется в Джулию, и они начинают бунтовать против системы, присоединяясь к подпольному братству. Однако их попытка сопротивления обречена на провал. Роман исследует темы тоталитаризма, пропаганды, контроля над информацией, манипуляции языком через новояз и уничтожения индивидуальной свободы. Фразы «Большой Брат смотрит на тебя», «Война — это мир», «Свобода — это рабство» стали символами тотального контроля. Книга оказала огромное влияние на культуру и политическую мысль.",
    genre: "Антиутопия",
    isFavorite: true,
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780452284234-L.jpg"
  },
  {
    id: "7",
    title: "О дивный новый мир",
    author: "Олдос Хаксли",
    year: 1932,
    rating: 4.6,
    description: "Антиутопия о будущем обществе, где люди генетически запрограммированы.",
    fullDescription: "«О дивный новый мир» — антиутопический роман Олдоса Хаксли, действие которого происходит в 2540 году в Мировом Государстве, где люди создаются в пробирках и разделены на строгие касты: Альфы (правители), Беты (помощники), Гаммы, Дельты и Эпсилоны (рабочие). Общество контролируется через генетическую инженерию, промывание мозгов во сне и наркотик сома, который обеспечивает постоянное счастье. Бернард Маркс, Альфа с физическими недостатками, чувствует себя изгоем. Он привозит из резервации «Дикаря» Джона, который вырос на книгах Шекспира и не может принять этот «дивный новый мир». Роман исследует темы о природе счастья, свободы, человечности и цене стабильности. Хаксли показывает мир, где все счастливы, но за счет потери всего, что делает нас людьми.",
    genre: "Антиутопия",
    isFavorite: false,
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780060850524-L.jpg"
  },
  {
    id: "8",
    title: "Марсианин",
    author: "Энди Уир",
    year: 2011,
    rating: 4.5,
    description: "История астронавта, оставшегося в одиночестве на Марсе.",
    fullDescription: "«Марсианин» — научно-фантастический роман Энди Уира, рассказывающий историю астронавта Марка Уотни, который был оставлен на Марсе после того, как его команда сочла его погибшим во время песчаной бури и эвакуировалась. Уотни просыпается один на враждебной планете с ограниченными запасами еды и воды. Используя свои навыки инженера и ботаника, он должен выжить до следующей миссии, которая прилетит через четыре года. Уотни выращивает картофель в марсианской почве, производит воду из ракетного топлива, ремонтирует оборудование и пытается связаться с Землей. Роман известен своим научным реализмом, точными расчетами и чувством юмора главного героя, который не теряет оптимизма даже в самых отчаянных ситуациях. Книга была экранизирована Ридли Скоттом с Мэттом Деймоном в главной роли.",
    genre: "Твердая научная фантастика",
    isFavorite: false,
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780553418026-L.jpg"
  },
  {
    id: "9",
    title: "Трилогия о Марсе",
    author: "Ким Стэнли Робинсон",
    year: 1993,
    rating: 4.4,
    description: "Эпическая трилогия о терраформировании и колонизации Марса.",
    fullDescription: "«Красный Марс» — первая книга трилогии Ким Стэнли Робинсона о колонизации и терраформировании Марса. История начинается с прибытия первой сотни колонистов на Марс в 2026 году, среди которых ученые, инженеры и политики. Роман детально описывает процесс терраформирования планеты: создание атмосферы, таяние полярных шапок, создание озер и рек. Однако колонисты разделяются на фракции: «красные» хотят сохранить Марс в первозданном виде, «зеленые» стремятся полностью терраформировать планету, а корпорации видят в ней источник прибыли. Политические конфликты, революции и войны разрывают колонию. Роман исследует философские вопросы о праве человека изменять другие миры, долголетии, социальной справедливости и экологии. Трилогия известна своим научным реализмом и глубоким исследованием социальных и экологических тем. Получила премию Небьюла.",
    genre: "Твердая научная фантастика",
    isFavorite: false,
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780553092043-L.jpg"
  },
  {
    id: "10",
    title: "Экспансия",
    author: "Джеймс С. А. Кори",
    year: 2011,
    rating: 4.6,
    description: "Космическая опера о человечестве в Солнечной системе.",
    fullDescription: "«Пробуждение Левиафана» — первый роман серии «Экспансия» (также известной как «Пространство»), написанный под псевдонимом Джеймс С. А. Кори (Дэниел Абрахам и Тай Франк). Действие происходит в будущем, где человечество колонизировало Солнечную систему: Марс стал независимой военной державой, внешний пояс заселен бедными рабочими, а Земля и Луна контролируют внутреннюю систему. История следует за экипажем ледокола «Кантербери» и их приключениями, которые начинаются с обнаружения таинственного заброшенного корабля «Скопели». Это открытие приводит к межпланетной войне и обнаружению протоплотности — инопланетной технологии, которая может изменить судьбу человечества. Экипаж, переименовавший свой корабль в «Росинант», оказывается в центре политических интриг и космических сражений. Роман сочетает хард-сай-фай с политическим триллером и детективом. Серия была адаптирована в популярный телесериал.",
    genre: "Космическая опера",
    isFavorite: true,
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780316129084-L.jpg"
  },
  {
    id: "11",
    title: "Дети времени",
    author: "Адриан Чайковски",
    year: 2015,
    rating: 4.7,
    description: "История о последних людях и их путешествии через космос.",
    fullDescription: "«Дети времени» — научно-фантастический роман Адриана Чайковски, который получил премию Артура Кларка. История разворачивается на двух временных линиях: одна следует за последними людьми на корабле «Гилгеймеш», путешествующими через космос в поисках нового дома после того, как Земля была уничтожена войной. Другая линия следует за эволюцией пауков на терраформированной планете, где ученые запустили эксперимент по ускоренной эволюции, но эксперимент пошел не так, как планировалось. Пауки развивают интеллект и создают цивилизацию, проходя через этапы, похожие на человеческую историю. Когда люди наконец достигают планеты, они сталкиваются с разумными пауками, которые видят в людях угрозу. Роман исследует темы эволюции, интеллекта, выживания, того, что значит быть человеком, и возможности сосуществования разных форм разумной жизни. Книга получила широкое признание за оригинальность и научную обоснованность.",
    genre: "Космическая опера",
    isFavorite: false,
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780356501501-L.jpg"
  },
  {
    id: "12",
    title: "Проект «Аве Мария»",
    author: "Энди Уир",
    year: 2021,
    rating: 4.5,
    description: "История о спасении Земли от катастрофы с помощью межзвездного путешествия.",
    fullDescription: "«Проект «Аве Мария»» — научно-фантастический роман Энди Уира, рассказывающий историю Райланда Грейса, школьного учителя физики, который просыпается на космическом корабле без памяти о том, как он туда попал и кто он такой. Он обнаруживает, что является единственным выжившим членом миссии по спасению Земли от катастрофы, вызванной Солнцем, которое начало производить смертоносное излучение, способное уничтожить все живое. Грейс должен восстановить свою память, понять цель миссии «Аве Мария» и использовать свои знания физики и математики, чтобы решить загадку и спасти человечество. Корабль направляется к далекой звезде Тау Кита, но Грейс не помнит, почему именно туда и что он должен сделать. Роман сочетает научную точность с напряженным сюжетом и элементами детектива. Книга была экранизирована с Райаном Гослингом в главной роли.",
    genre: "Твердая научная фантастика",
    isFavorite: false,
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780593135204-L.jpg"
  }
]

export default function Home() {
  const [books, setBooks] = useState<Book[]>([])
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [search, setSearch] = useState("")
  const [genre, setGenre] = useState("all")
  const [year, setYear] = useState("all")
  const [selectedBook, setSelectedBook] = useState<Book | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem("library-books")
    if (saved) {
      const parsed = JSON.parse(saved)
      const filtered = parsed.filter((b: Book) => b.id !== "5")
      const merged = filtered.map((b: Book) => {
        const original = booksData.find(orig => orig.id === b.id)
        return {
          ...b,
          fullDescription: b.fullDescription || original?.fullDescription || b.description || "",
          imageUrl: b.imageUrl || original?.imageUrl || "https://via.placeholder.com/300x400?text=No+Cover"
        }
      })
      setBooks(merged)
      localStorage.setItem("library-books", JSON.stringify(merged))
    } else {
      setBooks(booksData)
      localStorage.setItem("library-books", JSON.stringify(booksData))
    }
  }, [])

  const toggleFavorite = (id: string) => {
    const newBooks = books.map(b => b.id === id ? { ...b, isFavorite: !b.isFavorite } : b)
    setBooks(newBooks)
    localStorage.setItem("library-books", JSON.stringify(newBooks))
    if (selectedBook && selectedBook.id === id) {
      const updated = newBooks.find(b => b.id === id)
      if (updated) {
        setSelectedBook(updated)
      }
    }
  }

  let filtered = books

  if (favoritesOnly) {
    filtered = filtered.filter(b => b.isFavorite)
  }

  if (search) {
    const q = search.toLowerCase()
    filtered = filtered.filter(b => 
      b.title.toLowerCase().includes(q) || 
      b.author.toLowerCase().includes(q) || 
      b.description.toLowerCase().includes(q)
    )
  }

  if (genre !== "all") {
    filtered = filtered.filter(b => b.genre === genre)
  }

  if (year !== "all") {
    filtered = filtered.filter(b => b.year === parseInt(year))
  }

  const genres: string[] = []
  books.forEach(b => {
    if (!genres.includes(b.genre)) {
      genres.push(b.genre)
    }
  })
  genres.sort()

  const years: number[] = []
  books.forEach(b => {
    if (!years.includes(b.year)) {
      years.push(b.year)
    }
  })
  years.sort((a, b) => b - a)

  const total = books.length
  const favorites = books.filter(b => b.isFavorite).length
  let avg = 0
  if (books.length > 0) {
    const sum = books.reduce((s, b) => s + b.rating, 0)
    avg = sum / books.length
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">SF Archive</h1>
            <p className="text-muted-foreground">Science Fiction Archive — коллекция лучших научно-фантастических произведений</p>
          </div>
          <Button
            variant={favoritesOnly ? "default" : "outline"}
            onClick={() => setFavoritesOnly(!favoritesOnly)}
            className="gap-2"
          >
            <Heart className={favoritesOnly ? "fill-current" : ""} />
            {favoritesOnly ? "Показать все" : "Только избранные"}
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Всего книг</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{total}</div>
              <p className="text-xs text-muted-foreground">В коллекции</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Избранные</CardTitle>
              <Heart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{favorites}</div>
              <p className="text-xs text-muted-foreground">
                +{favorites > 0 ? favorites - 1 : 0} в этом месяце
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Средний рейтинг</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{avg.toFixed(1)}</div>
              <p className="text-xs text-muted-foreground">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                +0.2 с прошлого месяца
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Поиск по названию, автору или описанию..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Select value={genre} onValueChange={setGenre}>
                <SelectTrigger className="w-[180px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Все жанры" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Все жанры</SelectItem>
                  {genres.map(g => (
                    <SelectItem key={g} value={g}>{g}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={year} onValueChange={setYear}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Все годы" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Все годы</SelectItem>
                  {years.map(y => (
                    <SelectItem key={y} value={y.toString()}>{y}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {filtered.length !== books.length && (
          <div className="text-sm text-muted-foreground">
            Найдено книг: {filtered.length} из {books.length}
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map(book => (
            <Card key={book.id} className="hover:shadow-lg transition-shadow flex flex-col">
              <div className="relative w-full h-48 overflow-hidden rounded-t-lg">
                <img 
                  src={book.imageUrl} 
                  alt={book.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = "https://via.placeholder.com/300x400?text=No+Cover"
                  }}
                />
              </div>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-1">{book.title}</CardTitle>
                    <CardDescription className="text-sm">{book.author}</CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleFavorite(book.id)}
                    className="h-8 w-8"
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        book.isFavorite ? "fill-red-500 text-red-500" : "text-muted-foreground"
                      }`}
                    />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 flex-1 flex flex-col">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="secondary">{book.genre}</Badge>
                  <Badge variant="outline">{book.year}</Badge>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-3 flex-1">
                  {book.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                    <span className="text-sm font-medium">{book.rating}</span>
                    <span className="text-xs text-muted-foreground ml-1">/ 5.0</span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const fullBook = books.find(b => b.id === book.id)
                      if (fullBook) {
                        setSelectedBook(fullBook)
                      }
                    }}
                    className="gap-2"
                  >
                    <Info className="h-4 w-4" />
                    Подробнее
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filtered.length === 0 && (
          <Card className="p-12 text-center">
            <BookMarked className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <CardTitle>Нет книг для отображения</CardTitle>
            <CardDescription className="mt-2">
              {search || genre !== "all" || year !== "all"
                ? "Попробуйте изменить параметры поиска или фильтры"
                : favoritesOnly
                ? "Добавьте книги в избранное, чтобы увидеть их здесь"
                : "Библиотека пуста"}
            </CardDescription>
          </Card>
        )}

        <Dialog open={!!selectedBook} onOpenChange={(open: boolean) => !open && setSelectedBook(null)}>
          {selectedBook && (
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <div className="flex gap-4 mb-4">
                  <div className="w-32 h-48 flex-shrink-0">
                    <img 
                      src={selectedBook.imageUrl} 
                      alt={selectedBook.title}
                      className="w-full h-full object-cover rounded-lg"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.src = "https://via.placeholder.com/300x400?text=No+Cover"
                      }}
                    />
                  </div>
                  <div className="flex-1">
                    <DialogTitle className="text-2xl mb-2">{selectedBook.title}</DialogTitle>
                    <DialogDescription className="text-base mb-4">
                      {selectedBook.author} • {selectedBook.year}
                    </DialogDescription>
                    <div className="flex items-center gap-2 flex-wrap mb-2">
                      <Badge variant="secondary">{selectedBook.genre}</Badge>
                      <Badge variant="outline">{selectedBook.year}</Badge>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                        <span className="text-sm font-medium">{selectedBook.rating}</span>
                        <span className="text-xs text-muted-foreground ml-1">/ 5.0</span>
                      </div>
                    </div>
                  </div>
                </div>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div className="space-y-2">
                  <h3 className="font-semibold">Описание</h3>
                  <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                    {selectedBook.fullDescription || selectedBook.description || "Описание отсутствует"}
                  </p>
                </div>
                <div className="flex items-center justify-end gap-2 pt-4 border-t">
                  <Button
                    variant="outline"
                    onClick={() => toggleFavorite(selectedBook.id)}
                    className="gap-2"
                  >
                    <Heart
                      className={`h-4 w-4 ${selectedBook.isFavorite ? "fill-red-500 text-red-500" : ""}`}
                    />
                    {selectedBook.isFavorite ? "Удалить из избранного" : "Добавить в избранное"}
                  </Button>
                </div>
              </div>
            </DialogContent>
          )}
        </Dialog>
      </div>
    </div>
  )
}
