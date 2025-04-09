"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

// Import all baby images
const images = import.meta.glob("./weeks/img/week*/baby.jpg", { eager: true })

// Create a mapping function to get the correct image path for each week
const getImagePath = (week) => {
  const key = Object.keys(images).find((path) => path.includes(`week${week}/baby.jpg`))
  return key ? images[key].default : null
}

// Pregnancy data
const pregnancyData = [
  {
    size: "Size of a poppy seed",
    babyDevelopment:
      "Your baby is a tiny ball of cells called a blastocyst. The cells are rapidly dividing and will soon form the embryo and placenta.",
    motherChanges:
      "You may not feel any different yet, but your body is already preparing for pregnancy. Your hormone levels are changing, and the fertilized egg is implanting in your uterus.",
    tips: "Start taking prenatal vitamins with folic acid if you haven't already. Avoid alcohol, smoking, and limit caffeine intake.",
  },
  {
    size: "Size of a sweet pea",
    babyDevelopment:
      "Your baby's heart and circulatory system are forming. Tiny buds that will develop into arms and legs are appearing.",
    motherChanges:
      "You might start experiencing early pregnancy symptoms like fatigue, breast tenderness, and morning sickness.",
    tips: "Stay hydrated and eat small, frequent meals to help with nausea. Get plenty of rest as your body is working hard.",
  },
  {
    size: "Size of a blueberry",
    babyDevelopment:
      "Your baby's brain is developing rapidly. Facial features are beginning to form, including the eyes, nose, and mouth.",
    motherChanges:
      "Morning sickness may be in full swing. Your breasts might be more tender and you may need to urinate more frequently.",
    tips: "Try eating ginger or wearing acupressure wristbands to help with nausea. Keep crackers by your bed to eat before getting up.",
  },
  {
    size: "Size of a raspberry",
    babyDevelopment:
      "All essential organs have begun to form. Tiny fingers and toes are developing, and the neural tube that will become the spinal cord is closing.",
    motherChanges:
      "Your uterus is expanding, though you're not showing yet. You might feel more emotional due to hormonal changes.",
    tips: "Start documenting your pregnancy journey. Consider taking weekly photos to track your changing body.",
  },
  {
    size: "Size of a grape",
    babyDevelopment:
      "Your baby is now officially a fetus. The heart is fully formed and beating. Tiny earlobes, eyelids, and the tip of the nose are visible.",
    motherChanges:
      "Your blood volume is increasing. You may notice your skin breaking out or becoming more oily due to hormonal changes.",
    tips: "Schedule your first prenatal appointment if you haven't already. Consider which prenatal tests you might want to have.",
  },
  {
    size: "Size of a kumquat",
    babyDevelopment:
      "Your baby's vital organs are functioning. Tiny nails are beginning to form on fingers and toes. The baby can now make a fist.",
    motherChanges:
      "Your uterus is the size of a grapefruit. You may notice your waistline thickening, though you're probably not showing yet.",
    tips: "Start doing pelvic floor exercises (Kegels) to strengthen muscles that support your uterus, bladder, and bowels.",
  },
  {
    size: "Size of a fig",
    babyDevelopment:
      "Your baby's head is now about half the size of the body. The face is becoming more defined with the eyes moving closer together.",
    motherChanges:
      "You might notice your pants feeling tighter. Some women begin to show now, especially if this isn't your first pregnancy.",
    tips: "Consider shopping for maternity clothes or pants with stretchy waistbands for comfort.",
  },
  {
    size: "Size of a lime",
    babyDevelopment:
      "Your baby's reflexes are developing. They can now open and close their fingers, and their mouth can make sucking movements.",
    motherChanges:
      "Your uterus has grown to the size of a grapefruit. Morning sickness may begin to improve for some women.",
    tips: "If you're feeling better, try to incorporate gentle exercise like walking or prenatal yoga into your routine.",
  },
  {
    size: "Size of a peach",
    babyDevelopment:
      "Your baby's fingerprints are forming. The vocal cords are developing, and the baby is becoming more active, though you can't feel it yet.",
    motherChanges:
      "Your body is producing more blood to support your baby. You may feel warmer than usual and notice your heart beating faster.",
    tips: "Stay cool and comfortable. Wear loose, breathable clothing and drink plenty of water.",
  },
  {
    size: "Size of a lemon",
    babyDevelopment:
      "Your baby's arms have grown proportionate to the body. They can now make facial expressions, and the kidneys are producing urine.",
    motherChanges:
      "Your uterus is moving up from your pelvis to your abdomen. You may notice a small bump starting to show.",
    tips: "Start sleeping on your side, preferably the left, to improve blood flow to your baby.",
  },
  {
    size: "Size of an apple",
    babyDevelopment:
      "Your baby's skin is still thin and transparent. Lanugo, a fine hair, covers the body to keep the baby warm.",
    motherChanges: "You may be feeling less nauseous and more energetic. Your bump is becoming more noticeable.",
    tips: "This is a good time to start planning your baby's nursery and thinking about baby names.",
  },
  {
    size: "Size of an avocado",
    babyDevelopment:
      "Your baby can now make sucking and swallowing movements. The eyes are becoming more sensitive to light.",
    motherChanges:
      "You might start feeling your baby move, especially if this isn't your first pregnancy. It may feel like fluttering or bubbles.",
    tips: "Start talking to your baby - they can hear your voice now and will recognize it after birth.",
  },
  {
    size: "Size of a pear",
    babyDevelopment:
      "Your baby's skeleton is changing from cartilage to bone. The umbilical cord is growing stronger and thicker.",
    motherChanges:
      "Your uterus is about the size of a cantaloupe. You may notice a dark line (linea nigra) forming from your navel to your pubic bone.",
    tips: "Apply moisturizer to your growing belly to help with itchiness as your skin stretches.",
  },
  {
    size: "Size of a bell pepper",
    babyDevelopment:
      "Your baby's ears are now in their final position. They can hear your voice, heartbeat, and even sounds from outside your body.",
    motherChanges: "You may feel more energetic during this second trimester. Your bump is becoming more pronounced.",
    tips: "Consider signing up for childbirth classes. It's also a good time to research pediatricians.",
  },
  {
    size: "Size of an artichoke",
    babyDevelopment:
      "Your baby is developing a layer of brown fat that will help regulate body temperature after birth. Vernix, a waxy coating, protects the skin.",
    motherChanges:
      "You may start to feel your baby's movements more distinctly. Your uterus is now about the size of a cantaloupe.",
    tips: "Start doing kick counts to monitor your baby's movements. Contact your healthcare provider if you notice decreased movement.",
  },
  {
    size: "Size of a banana",
    babyDevelopment:
      "Your baby's movements are becoming more coordinated. They can suck their thumb and may even get hiccups, which you might feel.",
    motherChanges:
      "You may notice stretch marks developing on your abdomen, breasts, or thighs. Your belly button might start to protrude.",
    tips: "Stay active with gentle exercise like swimming or walking. This can help with common pregnancy discomforts.",
  },
  {
    size: "Size of a carrot",
    babyDevelopment:
      "Your baby's eyebrows and eyelids are fully formed. They're developing a regular sleep-wake cycle.",
    motherChanges: "You may experience leg cramps, especially at night. Your growing uterus might cause backaches.",
    tips: "Stretch your calf muscles before bed to help prevent leg cramps. Use a pregnancy pillow for better sleep.",
  },
  {
    size: "Size of a pomegranate",
    babyDevelopment:
      "Your baby's taste buds are developing. They can taste the foods you eat through the amniotic fluid.",
    motherChanges:
      "You may notice swelling in your feet and ankles. Your center of gravity is shifting as your belly grows.",
    tips: "Elevate your feet when sitting and avoid standing for long periods. Wear comfortable, supportive shoes.",
  },
  {
    size: "Size of a papaya",
    babyDevelopment:
      "Your baby's brain is rapidly developing. Their movements are becoming stronger and more frequent.",
    motherChanges:
      "You may experience Braxton Hicks contractions - practice contractions that feel like a tightening in your abdomen.",
    tips: "Stay hydrated to help reduce Braxton Hicks contractions. If they become regular or painful, contact your healthcare provider.",
  },
  {
    size: "Size of a grapefruit",
    babyDevelopment:
      "Your baby's lungs are developing and producing surfactant, which will help them breathe after birth.",
    motherChanges: "Your uterus now reaches your navel. You may notice your skin becoming itchier as it stretches.",
    tips: "Use a gentle, fragrance-free lotion to soothe itchy skin. Avoid hot showers, which can dry out your skin.",
  },
  {
    size: "Size of a cantaloupe",
    babyDevelopment:
      "Your baby's hearing is fully developed. They can recognize your voice and may respond to loud noises by moving or increasing their heart rate.",
    motherChanges:
      "You may notice stretch marks developing or becoming more pronounced. Your belly button might pop out.",
    tips: "Play music or read aloud to your baby. This stimulates their brain development and helps them recognize your voice.",
  },
  {
    size: "Size of a cauliflower",
    babyDevelopment:
      "Your baby's skin is becoming less transparent as fat accumulates underneath. Their eyes can now open and close.",
    motherChanges: "You may experience heartburn or indigestion as your growing uterus puts pressure on your stomach.",
    tips: "Eat smaller, more frequent meals and avoid lying down right after eating to help with heartburn.",
  },
  {
    size: "Size of a rutabaga",
    babyDevelopment:
      "Your baby's brain is very active now. They're practicing breathing movements by inhaling and exhaling amniotic fluid.",
    motherChanges:
      "Your uterus is about the size of a soccer ball. You may notice your belly button becoming more prominent.",
    tips: "Start thinking about your birth plan and preferences for labor and delivery.",
  },
  {
    size: "Size of a head of lettuce",
    babyDevelopment:
      "Your baby's eyes can now perceive light. They're developing more fat, making their skin look smoother.",
    motherChanges: "You may experience shortness of breath as your growing uterus pushes against your diaphragm.",
    tips: "Practice good posture and sit up straight to give your lungs more room to expand.",
  },
  {
    size: "Size of an eggplant",
    babyDevelopment: "Your baby's brain is developing rapidly. They can now blink their eyes and have eyelashes.",
    motherChanges:
      "You may notice more Braxton Hicks contractions. Your growing belly might make it harder to find comfortable sleeping positions.",
    tips: "Sleep on your side with pillows supporting your back and between your knees for better comfort.",
  },
  {
    size: "Size of a butternut squash",
    babyDevelopment:
      "Your baby is practicing breathing movements and can hiccup, which you might feel as rhythmic movements.",
    motherChanges:
      "Your uterus extends about 2-3 inches above your navel. You may notice your feet growing larger due to relaxed ligaments and swelling.",
    tips: "Consider buying shoes a half-size larger if your current ones feel tight.",
  },
  {
    size: "Size of a cabbage",
    babyDevelopment:
      "Your baby's eyes can now open and close. They're developing more fat under the skin, which will help regulate body temperature after birth.",
    motherChanges:
      "You may experience back pain as your growing belly shifts your center of gravity. Your uterus is pressing on your bladder, causing frequent urination.",
    tips: "Practice pelvic tilts to help alleviate back pain. Wear a supportive maternity belt if needed.",
  },
  {
    size: "Size of a coconut",
    babyDevelopment:
      "Your baby's brain is developing rapidly. They're growing fingernails and toenails, and their lungs are maturing.",
    motherChanges:
      "You may notice more swelling in your ankles and feet. Your growing uterus might cause shortness of breath.",
    tips: "Elevate your feet when sitting and avoid standing for long periods. Stay hydrated and limit salt intake to reduce swelling.",
  },
  {
    size: "Size of a pineapple",
    babyDevelopment:
      "Your baby is gaining weight rapidly. Their bones are fully developed, though still soft and flexible for birth.",
    motherChanges:
      "You may feel the baby dropping lower in your pelvis (lightening), especially if this is your first pregnancy. This might make breathing easier but increase pressure on your bladder.",
    tips: "Pack your hospital bag and make sure your car seat is properly installed.",
  },
  {
    size: "Size of a honeydew melon",
    babyDevelopment:
      "Your baby's immune system is developing. They're practicing breathing movements and can respond to light, sound, and touch.",
    motherChanges:
      "You may notice more Braxton Hicks contractions. Your growing belly might make it harder to find comfortable positions.",
    tips: "Practice relaxation techniques for labor, such as deep breathing and visualization.",
  },
  {
    size: "Size of a pumpkin",
    babyDevelopment:
      "Your baby is continuing to gain weight. Their lungs are nearly fully developed, and they're practicing breathing movements.",
    motherChanges:
      "You may feel more tired as your body prepares for labor. Your growing belly might cause discomfort when sleeping or moving.",
    tips: "Rest when you can and use pillows to support your body when sleeping.",
  },
  {
    size: "Size of a watermelon",
    babyDevelopment:
      "Your baby is running out of room to move but is still active. Their lungs are continuing to mature in preparation for birth.",
    motherChanges:
      "You may notice increased vaginal discharge. Your cervix might begin to efface (thin) and dilate (open) in preparation for labor.",
    tips: "Know the signs of labor and when to call your healthcare provider.",
  },
  {
    size: "Size of a winter melon",
    babyDevelopment: "Your baby is considered full-term now. They're continuing to gain weight and develop fat stores.",
    motherChanges:
      "You may feel the baby drop lower in your pelvis, which can increase pressure on your bladder but make breathing easier.",
    tips: "Rest as much as possible and finalize any preparations for bringing your baby home.",
  },
  {
    size: "Size of a mini watermelon",
    babyDevelopment:
      "Your baby's lungs are fully mature. They're continuing to gain weight and develop fat stores for after birth.",
    motherChanges:
      "You may feel very uncomfortable with your large belly. Your cervix might be effacing and dilating more.",
    tips: "Stay hydrated and watch for signs of labor, such as regular contractions, water breaking, or bloody show.",
  },
  {
    size: "Size of a jackfruit",
    babyDevelopment:
      "Your baby is considered late-term now. They've shed most of the lanugo (fine hair) and vernix (waxy coating) that covered their skin.",
    motherChanges: "You may feel very ready to give birth. Your cervix might be continuing to efface and dilate.",
    tips: "Try walking, gentle stretching, or other activities suggested by your healthcare provider to encourage labor to begin naturally.",
  },
  {
    size: "Size of a watermelon",
    babyDevelopment:
      "Your baby is fully developed and ready to meet you! Their lungs and other organs are mature and functioning.",
    motherChanges:
      "You may be experiencing more frequent and stronger Braxton Hicks contractions. Your body is preparing for labor and delivery.",
    tips: "Rest when you can and stay hydrated. Keep your phone charged and your hospital bag ready for when labor begins.",
  },
  {
    size: "Size of a pumpkin",
    babyDevelopment:
      "Your baby is considered post-term after 42 weeks. They continue to grow and develop, though at a slower rate.",
    motherChanges:
      "You may feel very uncomfortable and eager to give birth. Your healthcare provider will monitor you and your baby closely.",
    tips: "Discuss options with your healthcare provider if you go past your due date. They may recommend induction if there are concerns about your or your baby's health.",
  },
]

export default function Preg() {
  // State
  const [activeTab, setActiveTab] = useState("timeline")
  const [currentWeek, setCurrentWeek] = useState(1)
  const [activeDetailTab, setActiveDetailTab] = useState("baby")
  const [isMobile, setIsMobile] = useState(false)

  // Check if mobile on mount and when window resizes
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    // Initial check
    checkIfMobile()

    // Add event listener
    window.addEventListener("resize", checkIfMobile)

    // Cleanup
    return () => {
      window.removeEventListener("resize", checkIfMobile)
    }
  }, [])

  // Handle previous week button click
  const handlePrevWeek = () => {
    if (currentWeek > 1) {
      setCurrentWeek(currentWeek - 1)
    }
  }

  // Handle next week button click
  const handleNextWeek = () => {
    if (currentWeek < 40) {
      setCurrentWeek(currentWeek + 1)
    }
  }

  // Render week timeline
  const renderWeekTimeline = () => {
    const visibleWeeks = isMobile ? 5 : 10
    const startWeek = Math.max(1, Math.min(currentWeek - Math.floor(visibleWeeks / 2), 40 - visibleWeeks + 1))
    const endWeek = Math.min(startWeek + visibleWeeks - 1, 40)

    const weeks = []
    for (let week = startWeek; week <= endWeek; week++) {
      weeks.push(
        <button
          key={week}
          className={`w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center cursor-pointer flex-shrink-0 font-medium transition-all duration-200 ${
            week === currentWeek ? "bg-pink-600 text-white border-pink-600 hover:bg-pink-700" : "hover:bg-gray-100"
          }`}
          onClick={() => setCurrentWeek(week)}
        >
          {week}
        </button>,
      )
    }

    return weeks
  }

  // Render week info
  const renderWeekInfo = () => {
    if (currentWeek < 1 || currentWeek > pregnancyData.length) {
      return (
        <div className="text-center py-8">
          <p>Loading week information...</p>
        </div>
      )
    }

    const data = pregnancyData[currentWeek - 1]

    return (
      <div className="flex flex-col md:flex-row">
        <div className="bg-pink-50 p-6 flex flex-col items-center justify-center md:w-1/3">
          <div className="text-center mb-4">
            <h2 className="text-2xl font-bold text-pink-700">Week {currentWeek}</h2>
            <p className="text-pink-600 font-medium">{data.size}</p>
          </div>
          <div className="w-40 h-40 rounded-full overflow-hidden bg-white shadow-inner flex items-center justify-center">
            <img
              src={getImagePath(currentWeek) || "/placeholder.svg?height=160&width=160"}
              alt={`Baby at week ${currentWeek}`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="p-6 md:w-2/3">
          <div>
            <div className="grid grid-cols-3 gap-2 bg-gray-100 p-1 rounded-lg mb-4">
              <button
                className={`py-2 text-center bg-none border-none rounded transition-all duration-200 font-medium ${
                  activeDetailTab === "baby" ? "bg-white shadow" : ""
                }`}
                onClick={() => setActiveDetailTab("baby")}
              >
                Baby
              </button>
              <button
                className={`py-2 text-center bg-none border-none rounded transition-all duration-200 font-medium ${
                  activeDetailTab === "mother" ? "bg-white shadow" : ""
                }`}
                onClick={() => setActiveDetailTab("mother")}
              >
                Mother
              </button>
              <button
                className={`py-2 text-center bg-none border-none rounded transition-all duration-200 font-medium ${
                  activeDetailTab === "tips" ? "bg-white shadow" : ""
                }`}
                onClick={() => setActiveDetailTab("tips")}
              >
                Tips
              </button>
            </div>

            <div className={`pt-4 ${activeDetailTab === "baby" ? "block" : "hidden"}`}>
              <h3 className="text-lg font-medium mb-2">Baby's Development</h3>
              <p className="text-gray-700">{data.babyDevelopment}</p>
            </div>

            <div className={`pt-4 ${activeDetailTab === "mother" ? "block" : "hidden"}`}>
              <h3 className="text-lg font-medium mb-2">Changes in Your Body</h3>
              <p className="text-gray-700">{data.motherChanges}</p>
            </div>

            <div className={`pt-4 ${activeDetailTab === "tips" ? "block" : "hidden"}`}>
              <h3 className="text-lg font-medium mb-2">Tips for This Week</h3>
              <p className="text-gray-700">{data.tips}</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Render week grid
  const renderWeekGrid = () => {
    return pregnancyData.map((data, index) => {
      const week = index + 1
      return (
        <div
          key={week}
          className={`bg-white rounded-lg shadow p-4 cursor-pointer transition-all duration-200 border border-transparent hover:shadow-md ${
            week === currentWeek ? "border-pink-300 shadow-md" : ""
          }`}
          onClick={() => {
            setCurrentWeek(week)
            setActiveTab("timeline")
          }}
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full overflow-hidden bg-pink-50 flex items-center justify-center flex-shrink-0">
              <img
                src={getImagePath(week) || "/placeholder.svg?height=64&width=64"}
                alt={`Week ${week}`}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="font-medium">Week {week}</h3>
              <p className="text-sm text-gray-500">{data.size}</p>
            </div>
          </div>
        </div>
      )
    })
  }

  return (
    <div className="bg-gradient-to-b from-pink-50 to-blue-50 min-h-screen text-gray-700">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-center text-4xl text-pink-600 font-bold mb-1">Pregnancy Journey</h1>
        <p className="text-center text-gray-500 mb-8">Track your baby's development week by week</p>

        <div className="mb-6">
          <div className="grid grid-cols-2 gap-2 bg-gray-100 p-1 rounded-lg mb-6">
            <button
              className={`py-2 text-center bg-none border-none rounded transition-all duration-200 font-medium ${
                activeTab === "timeline" ? "bg-white shadow" : ""
              }`}
              onClick={() => setActiveTab("timeline")}
            >
              Timeline
            </button>
            <button
              className={`py-2 text-center bg-none border-none rounded transition-all duration-200 font-medium ${
                activeTab === "week-by-week" ? "bg-white shadow" : ""
              }`}
              onClick={() => setActiveTab("week-by-week")}
            >
              Week by Week
            </button>
          </div>

          <div className={activeTab === "timeline" ? "block" : "hidden"}>
            <div className="flex items-center justify-center gap-4 my-4">
              <button
                className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center cursor-pointer transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 disabled:hover:bg-white"
                onClick={handlePrevWeek}
                disabled={currentWeek === 1}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="text-lg font-medium">
                Week <span>{currentWeek}</span>
              </div>
              <button
                className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center cursor-pointer transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 disabled:hover:bg-white"
                onClick={handleNextWeek}
                disabled={currentWeek === 40}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2 mb-6">{renderWeekTimeline()}</div>

            <div className="bg-white rounded-lg overflow-hidden shadow">{renderWeekInfo()}</div>
          </div>

          <div
            className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 ${activeTab === "week-by-week" ? "block" : "hidden"}`}
          >
            {renderWeekGrid()}
          </div>
        </div>
      </div>
    </div>
  )
}
