

@ui @core @hero
Feature: Hero Showcase and Value Proposition
  As a visiting parent or student
  I want to see verified credentials and key trust metrics immediately
  So that I feel confident exploring trial academic sessions.

  Background:
    Given the user opens the BrightPath landing page on "screen-homepage"

  @ui @happy-path
  Scenario: Display trust stats and primary call-to-actions on hero section
    Then the hero title "Personalized 1-on-1 In-Home and Online Academic Tutoring" is visible
    And the floating trust bar displays "98% Score Improvement"
    And the floating trust bar displays "500+ Certified Tutors"
    And the floating trust bar displays "15k+ Sessions"
    And the floating trust bar displays "4.9/5 Rating"
    And the primary CTA button "Book Free Trial Class" is enabled
    And the secondary CTA button "Explore Subjects" is enabled

  @ui @responsive
  Scenario: Primary CTA smooth scrolls to free trial booking section
    When the user clicks the "Book Free Trial Class" button
    Then the viewport smoothly scrolls to the trial booking form on "screen-admissions-booking"
    And the first form field "Parent Full Name" receives focus

#------------------------------------------------------------------------

@ui @filter @curriculum
Feature: Interactive Subject and Grade Level Filter Grid
  As a prospective parent or high school student
  I want to filter subjects by grade and curriculum track
  So that I can quickly review appropriate syllabus options and enroll.

  Background:
    Given the user navigates to the "screen-programs" view

  @ui @happy-path
  Scenario Outline: Filter curriculum grid by grade level category
    When the user selects the "<grade_filter>" category pill
    Then the curriculum card grid updates to show "<expected_subject>"
    And each matching card exhibits course duration and "Enroll in Plan" CTA

    Examples:
      | grade_filter           | expected_subject              |
      | High School STEM       | Advanced Physics & Algebra II |
      | Coding & Technology    | Python & Algorithms 101       |
      | Competitive Exam Prep  | SAT / ACT & Olympiad Drills   |
      | Middle School          | Foundational Pre-Algebra      |

  @ui @accessibility
  Scenario: Keyboard navigation across curriculum filter pills
    When the user tabs into the grade filter pill group
    Then the active filter pill has "aria-selected=true"
    And pressing "ArrowRight" moves focus to the subsequent grade category

#------------------------------------------------------------------------

@ui @trust @tutors
Feature: Verified Tutor Spotlight & 3-Step Methodology
  As a safety-conscious parent
  I want to see verified tutor background standards and academic pedagogy
  So that I trust the educator entering my home.

  Background:
    Given the user views the "screen-tutors-safety" section

  @ui @happy-path
  Scenario: Display educator credentials and three-step framework
    Then the "Match, Assess, Excel" 3-step walkthrough cards are displayed in sequential order
    And each tutor spotlight card displays "Background Check Verified" badge
    And each tutor spotlight card displays minimum 3 years verified experience

  @ui @happy-path
  Scenario: Toggle parent testimonial validation
    When the user clicks next on the testimonial carousel
    Then the testimonial text shifts with an animated transition
    And the parent reviewer name and verified student score increase badge are shown

#------------------------------------------------------------------------

@ui @faq @accessibility
Feature: Parent FAQ Accordion
  As an undecided parent
  I want quick answers to logistical and safety questions
  So that I can confidently proceed to booking a demo session.

  Background:
    Given the user navigates to the FAQ section on "screen-admissions-booking"

  @ui @happy-path
  Scenario: Expand an FAQ panel to view answer
    Given all FAQ panels are collapsed by default
    When the user clicks on "What happens if my child needs a tutor replacement?"
    Then the selected FAQ panel expands with the explanatory response
    And the header aria-expanded attribute is "true"

  @ui @accessibility
  Scenario: Accordion exclusive single expansion
    Given the FAQ question "What happens if my child needs a tutor replacement?" is expanded
    When the user clicks on "Are in-home tutors background-verified?"
    Then the previous panel collapses with aria-expanded "false"
    And the new question panel expands with aria-expanded "true"

#------------------------------------------------------------------------

@ui @booking @lead-gen
Feature: Interactive Free Demo Booking and Consultation Form
  As a parent seeking academic support
  I want to fill out and submit a free 45-minute demo request
  So that BrightPath matches a vetted tutor for my child's curriculum.

  Background:
    Given the user is on the Free Demo Booking Form on "screen-admissions-booking"

  @ui @happy-path
  Scenario: Successfully submitting trial lesson request with valid data
    When the user fills in "Parent Full Name" with "Sarah Jenkins"
    And the user fills in "Phone Number" with "555-019-2834"
    And the user fills in "Email Address" with "sarah.j@example.com"
    And the user selects "Grade 9" from the student grade dropdown
    And the user selects "Advanced Algebra & Physics" from target subjects
    And the user selects "In-Home Tutoring" as mode
    And the user clicks "Request Free 45-Min Demo"
    Then the form replaces the inputs with a success confirmation card
    And the confirmation displays "Thank you Sarah! An academic advisor will call within 2 hours"
