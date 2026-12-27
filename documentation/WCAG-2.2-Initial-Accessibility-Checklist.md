# WCAG 2.2 Initial Accessibility Checklist

**Project:** Digital Accessibility & Automated WCAG Contrast / UI
Auditor\
**Document type:** Week 1 Research Deliverable\
**Version:** 1.0\
**Prepared by:** Harsh\
**Status:** Initial draft

------------------------------------------------------------------------

## 1. Purpose

This document records the initial accessibility checks selected for the
Digital Accessibility Auditor. It is intended to guide the first version
of the project's scanning and reporting features.

The project plan describes an auditor that accepts a website URL or
frontend build, examines the rendered page and DOM, evaluates
accessibility rules, and reports issues with their severity and
suggested fixes.

This checklist is an initial scope, not a statement that the scanner
already implements or passes these checks.

## 2. Selected WCAG 2.2 checks

  ----------------------------------------------------------------------------
  WCAG criterion                   Level What the auditor Initial testing
                                         should check     approach
  ---------------- --------------------- ---------------- --------------------
  1.1.1 Non-text                       A Whether images   DOM inspection and
  Content                                have an `alt`    manual review
                                         attribute. Flag  
                                         missing          
                                         alternatives;    
                                         empty            
                                         alternatives and 
                                         their            
                                         suitability may  
                                         need human       
                                         review.          

  1.3.1 Info and                       A Whether          DOM inspection and
  Relationships                          structure and    manual review
                                         relationships    
                                         are conveyed     
                                         through suitable 
                                         markup, such as  
                                         headings, lists, 
                                         tables, and form 
                                         labels.          

  1.4.3 Contrast                      AA Whether text     Computed-style
  (Minimum)                              contrast meets   inspection and
                                         4.5:1 for normal contrast calculation
                                         text and 3:1 for 
                                         large text,      
                                         subject to the   
                                         criterion's      
                                         exceptions.      

  1.4.11 Non-text                     AA Whether relevant Style inspection,
  Contrast                               visual           contrast
                                         information in   calculation, and
                                         UI components    manual review
                                         and graphical    
                                         objects has at   
                                         least 3:1        
                                         contrast against 
                                         adjacent colors, 
                                         subject to       
                                         exceptions.      

  2.1.1 Keyboard                       A Whether page     Keyboard-based
                                         functionality    browser testing
                                         can be operated  
                                         using a          
                                         keyboard.        

  2.4.7 Focus                         AA Whether a        Keyboard testing and
  Visible                                visible          visual review
                                         keyboard-focus   
                                         indicator is     
                                         available when   
                                         an element       
                                         receives focus.  

  2.4.11 Focus Not                    AA Whether a        Viewport and
  Obscured                               focused          keyboard testing
  (Minimum)                              component is at  
                                         least partially  
                                         visible and not  
                                         entirely hidden  
                                         by               
                                         author-created   
                                         content.         

  3.3.2 Labels or                      A Whether form     DOM inspection and
  Instructions                           fields have      manual review
                                         labels or        
                                         instructions     
                                         where required.  

  4.1.2 Name,                          A Whether          Accessibility-tree
  Role, Value                            applicable       inspection and
                                         user-interface   manual review
                                         components       
                                         expose their     
                                         accessible name, 
                                         role, and        
                                         state/value to   
                                         assistive        
                                         technologies.    
  ----------------------------------------------------------------------------

## 3. Initial checklist

Use the following checklist when reviewing a target website. Record each
result as **Pass**, **Fail**, **Needs Review**, or **Not Applicable**.

  ----------------------------------------------------------------------------
                No. Check            WCAG          Result        Notes
                                     reference                   
  ----------------- ---------------- ------------- ------------- -------------
                  1 Images have      1.1.1         Not Tested    
                    appropriate text                             
                    alternatives.                                

                  2 Content          1.3.1         Not Tested    
                    structure and                                
                    relationships                                
                    use suitable                                 
                    semantic markup.                             

                  3 Text contrast    1.4.3         Not Tested    
                    meets the                                    
                    applicable                                   
                    minimum ratio.                               

                  4 Relevant         1.4.11        Not Tested    
                    non-text UI and                              
                    graphical                                    
                    elements meet                                
                    contrast                                     
                    requirements.                                

                  5 Page             2.1.1         Not Tested    
                    functionality is                             
                    operable using a                             
                    keyboard.                                    

                  6 Keyboard focus   2.4.7         Not Tested    
                    is visibly                                   
                    indicated.                                   

                  7 Focused          2.4.11        Not Tested    
                    components are                               
                    not entirely                                 
                    obscured by                                  
                    author-created                               
                    content.                                     

                  8 Form controls    3.3.2         Not Tested    
                    have appropriate                             
                    labels or                                    
                    instructions.                                

                  9 Applicable UI    4.1.2         Not Tested    
                    components                                   
                    expose                                       
                    accessible name,                             
                    role, and                                    
                    state/value.                                 
  ----------------------------------------------------------------------------

### Result definitions

-   **Pass:** The check was performed and the requirement was satisfied
    for the tested content.
-   **Fail:** The check was performed and a potential or confirmed issue
    was found.
-   **Needs Review:** Automated inspection cannot determine the result
    reliably; human verification is needed.
-   **Not Applicable:** The criterion does not apply to the content
    being reviewed.
-   **Not Tested:** The check has not yet been performed.

## 4. Proposed findings format

For each issue identified by the scanner, the report should aim to
include:

  -----------------------------------------------------------------------
  Field                               Description
  ----------------------------------- -----------------------------------
  Rule ID                             WCAG success criterion reference

  Issue title                         Short name for the finding

  Description                         What was detected and why it may be
                                      an accessibility issue

  Severity                            Project-defined severity, such as
                                      High, Medium, or Low

  Element reference                   Relevant element, selector, or DOM
                                      location when available

  Suggested fix                       Practical remediation guidance or
                                      an example

  Review status                       Automated finding, needs manual
                                      review, or verified result
  -----------------------------------------------------------------------

Severity labels are project reporting categories; they are not WCAG
conformance levels.

## 5. Automation boundaries

Some checks can be partially automated through DOM inspection, computed
styles, contrast calculations, and browser automation. Examples include
detecting missing `alt` attributes, checking certain label associations,
and calculating text contrast where foreground and background colors can
be determined.

Other checks require human judgment or manual interaction. Examples
include deciding whether alternative text is meaningful, confirming that
keyboard workflows are usable, and evaluating whether a focus indicator
is sufficiently clear.

An automated result should therefore be presented as a finding for
review where the tool cannot reliably determine conformance. A scan
alone should not be described as proof of full WCAG 2.2 compliance.

## 6. Scope for the initial project version

Based on the project plan, the initial research and checklist will help
define the first set of accessibility checks supported by the auditor.
The checklist is a starting point and can be refined as the DOM scanner,
analysis rules, and reporting workflow are implemented.

The wider project workflow described in the technical plan is:

1.  Accept a website URL or frontend build.
2.  Crawl and inspect the rendered DOM.
3.  Evaluate selected accessibility rules.
4.  Prepare a report containing findings and severity.
5.  Provide remediation suggestions where possible.

## 7. References

-   [W3C -- Web Content Accessibility Guidelines (WCAG)
    2.2](https://www.w3.org/TR/WCAG22/)
-   [W3C -- Understanding WCAG
    2.2](https://www.w3.org/WAI/WCAG22/Understanding/)

------------------------------------------------------------------------

**Prepared for:** Digital Accessibility & Automated WCAG Auditor\
**Deliverable:** Initial WCAG 2.2 research checklist
