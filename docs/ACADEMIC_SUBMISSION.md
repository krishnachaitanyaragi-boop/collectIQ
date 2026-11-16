# CollectIQ — Academic Submission Guide

## 1. Subject relevance

CollectIQ demonstrates Software Development and System Design through a complete application lifecycle.

| Academic topic | CollectIQ evidence |
|---|---|
| Requirement engineering | PRD and SRS |
| Feasibility study | Technical, operational and economic feasibility |
| SDLC | Roadmap and iteration history |
| UML | Use case, class, sequence and activity diagrams |
| Database design | ER model, constraints, indexes and migrations |
| Architecture | Modular monolith and layered design |
| API design | API specification and implemented endpoints |
| Software principles | Modularity, separation of concerns, SOLID, DRY |
| Security | Authentication, RBAC, RLS and audit |
| Testing | Test plan, automated test results |
| Deployment | Vercel/Supabase deployment notes |
| Maintenance | Issue log, version history and future enhancements |

## 2. Recommended academic report structure

1. Title page
2. Certificate/declaration (if required by institution)
3. Acknowledgement
4. Abstract
5. Introduction
6. Problem statement
7. Existing system and limitations
8. Proposed system
9. Objectives and scope
10. Feasibility study
11. Software requirements specification
12. SDLC model and development methodology
13. System architecture
14. UML diagrams
15. Data flow diagrams
16. Database design and ER diagram
17. Module descriptions
18. UI screenshots
19. Implementation details
20. Testing strategy and test results
21. Security considerations
22. Results and discussion
23. Limitations
24. Future enhancements
25. Conclusion
26. References
27. Appendix/user manual

## 3. Diagrams to prepare

- System context diagram
- Use case diagram
- DFD Level 0 and Level 1
- ER diagram
- Class diagram
- Sequence diagram for payment recording
- Sequence diagram for reminder approval and sending
- Activity diagram for invoice lifecycle
- Component/architecture diagram
- Deployment diagram

## 4. SDLC model recommendation

Use **Agile iterative development** for implementation:
- Deliver a working increment per milestone.
- Review requirements and test results after each increment.
- Maintain a prioritized backlog.
- Demonstrate working functionality regularly.

For academic documentation, explain why iterative development is suitable: requirements can be refined as the product is tested, and core financial functionality can be validated before advanced AI features are added.

## 5. Demonstration script

1. Sign in as workspace owner.
2. Create a workspace and invite users.
3. Create a client.
4. Create and issue an invoice.
5. Record a partial payment.
6. Show updated outstanding balance.
7. Use seeded overdue data to run collection evaluation.
8. Generate an AI reminder draft.
9. Approve it as finance manager.
10. Send only to a test email recipient.
11. Display risk explanation and dashboard metrics.
12. Sign in as viewer and show that financial mutations are blocked.

## 6. Evidence to retain

- Screenshots of each completed module.
- Architecture and database diagrams.
- Migration history.
- Git commit history.
- Test reports.
- API examples.
- Deployment URL (if public).
- Known issues and limitations.
- A short demo video, if permitted.

## 7. Viva preparation questions

- Why did you choose a modular monolith?
- Why PostgreSQL instead of a document database?
- What is the difference between authentication and authorization?
- How does RLS protect workspace data?
- How do you prevent duplicate payment records?
- How do you handle partial payments?
- Why should AI not calculate invoice balances?
- How do background jobs work?
- What happens if email delivery fails?
- How do you prevent reminders from being sent after payment?
- How is DSO calculated?
- What testing did you perform?
- How could the system scale in the future?
