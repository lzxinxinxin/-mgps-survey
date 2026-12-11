<div align="center">
<h1>Fidelity and Validity in Multimodal Geometric Problem Solving: A Survey</h1>
<p>Zhixin Liu, <a href="https://homepage.hit.edu.cn/tonghuasu">Tonghua Su</a> et al.</p>
<!-- <p>Zhixin Liu, <a href="https://homepage.hit.edu.cn/tonghuasu">Tonghua Su</a>, Songze Li, Qiufeng Wang, Peijie Wang, Guopeng Liu, and Cheng-Lin Liu</p> -->
<p><a href="https://lzxinxinxin.github.io/-mgps-survey/">Project Page</a> · <a href="assets/manuscript.pdf">Paper PDF</a> · <a href="#paper-list">Paper List</a> · <a href="#citation">Citation</a></p>
</div>

## Overview

This survey examines multimodal geometric problem solving through two questions. **Condition fidelity** asks whether the solver recovers the conditions stated in the problem. **Deductive validity** asks whether its inference steps follow from the premises. The survey connects these questions across condition extraction, solving methods, model adaptation, and evaluation.

![Organization of the MGPS survey](assets/figure-2.webp)

## Table of Contents

- [Paper List](#paper-list)
  - [Condition Extraction and Representation](#condition-extraction-and-representation)
  - [Geometric Problem Solving Methods](#geometric-problem-solving-methods)
  - [Training Data and Model Adaptation](#training-data-and-model-adaptation)
  - [Evaluation of Multimodal Geometric Problem Solving](#evaluation-of-multimodal-geometric-problem-solving)
  - [Additional References](#additional-references)
- [Citation](#citation)
- [Contact](#contact)

## Paper List

The catalog contains **247 references** from the manuscript. Section tables follow the original citation numbers. A paper appears in each section that cites it.

[Complete numbered bibliography](REFERENCES.md) · [Download BibTeX](data/references.bib) · [Search on the project page](https://lzxinxinxin.github.io/-mgps-survey/#papers)

### Condition Extraction and Representation

<details>
<summary>View 29 papers</summary>

| Ref. | Year | Venue | Paper |
| ---: | ---: | --- | --- |
| 1 | 2014 | Proc. AAAI Conf. Artif. Intell. | [Diagram Understanding in Geometry Questions](<https://doi.org/10.1609/aaai.v28i1.9146>) |
| 2 | 2015 | Proc. Conf. Empirical Methods Natural Lang. Process. (EMNLP) | [Solving Geometry Problems: Combining Text and Diagram Interpretation](<https://doi.org/10.18653/v1/D15-1171>) |
| 3 | 2021 | Proc. 59th Annu. Meeting Assoc. Comput. Linguist. and 11th Int. Joint Conf. Natural Lang. Process. (ACL-IJCNLP), vol. 1, Long Papers | [Inter-GPS: Interpretable Geometry Problem Solving with Formal Language and Symbolic Reasoning](<https://doi.org/10.18653/v1/2021.acl-long.528>) |
| 8 | 2023 | arXiv | [FormalGeo: An Extensible Formalized Framework for Olympiad Geometric Problem Solving](<https://arxiv.org/abs/2310.18021>) |
| 11 | 2024 | Proc. Eur. Conf. Comput. Vis. (ECCV) | [MATHVERSE: Does Your Multi-modal LLM Truly See the Diagrams in Visual Math Problems?](<https://doi.org/10.1007/978-3-031-73242-3_10>) |
| 13 | 2025 | Proc. IEEE/CVF Int. Conf. Comput. Vis. (ICCV) | [Pi-GPS: Enhancing Geometry Problem Solving by Unleashing the Power of Diagrammatic Information](<https://doi.org/10.1109/iccv51701.2025.00150>) |
| 14 | 2026 | Findings Assoc. Comput. Linguist. (ACL) | [Geoparsing: Diagram Parsing for Plane and Solid Geometry with a Unified Formal Language](<https://doi.org/10.18653/v1/2026.findings-acl.1494>) |
| 16 | 2026 | Findings Assoc. Comput. Linguist. (EMNLP) | [BiNSGPS: Geometry Problem Solving via Bidirectional Neuro-Symbolic Interaction](<https://doi.org/10.18653/2026.findings-emnlp.174>) |
| 23 | 2025 | Proc. 13th Int. Conf. Learn. Represent. (ICLR) | [G-LLaVA: Solving Geometric Problem with Multi-Modal Large Language Model](<https://proceedings.iclr.cc/paper_files/paper/2025/hash/09afabe33dc7db66530dea6483b22e5d-Abstract-Conference.html>) |
| 28 | 2026 | Proc. 14th Int. Conf. Learn. Represent. (ICLR) | [AutoGPS: Automated Geometry Problem Solving via Multimodal Formalization and Deductive Reasoning](<https://proceedings.iclr.cc/paper_files/paper/2026/hash/cd476d01692c508ddf1cb43c6279a704-Abstract-Conference.html>) |
| 39 | 2026 | Neural Netw. | [EAGLE: Elevating Geometric Reasoning through LLM-empowered Visual Instruction Tuning](<https://arxiv.org/abs/2408.11397>) |
| 40 | 2025 | Nature | [DeepSeek-R1 Incentivizes Reasoning in LLMs through Reinforcement Learning](<https://doi.org/10.1038/s41586-025-09422-z>) |
| 41 | 2026 | Findings Assoc. Comput. Linguist. (EMNLP) | [CapGeo-Bench: Decoupling Visual Perception from Reasoning and Evaluating Geometric Understanding](<https://doi.org/10.18653/2026.findings-emnlp.1062>) |
| 42 | 2025 | Findings Assoc. Comput. Linguist. (EMNLP) | [GeoPQA: Bridging the Visual Perception Gap in MLLMs for Geometric Reasoning](<https://doi.org/10.18653/v1/2025.findings-emnlp.1400>) |
| 43 | 2022 | Proc. 31st Int. Joint Conf. Artif. Intell. (IJCAI) | [Plane Geometry Diagram Parsing](<https://doi.org/10.24963/ijcai.2022/228>) |
| 44 | 2025 | Symmetry | [FGeo-Parser: Autoformalization and Solution of Plane Geometric Problems](<https://doi.org/10.3390/sym17010008>) |
| 45 | 2024 | Findings Assoc. Comput. Linguist. (NAACL) | [GOLD: Geometry Problem Solver with Natural Language Description](<https://doi.org/10.18653/v1/2024.findings-naacl.19>) |
| 46 | 2026 | Proc. IEEE/CVF Conf. Comput. Vis. Pattern Recognit. Findings Track (CVPRF) | [Concise Geometric Description as a Bridge: Unleashing the Potential of LLM for Plane Geometry Problem Solving](<https://ieeexplore.ieee.org/document/11698292/>) |
| 47 | 2025 | Appl. Sci. | [A Knowledge and Semantic Fusion Method for Automatic Geometry Problem Understanding](<https://doi.org/10.3390/app15073857>) |
| 48 | 2026 | Proc. Conf. Empirical Methods Natural Lang. Process. (EMNLP) | [RIGOR: Atomic Semantic Normalization and Declarative Constraint Reasoning for Geometry Problem Solving](<https://doi.org/10.18653/2026.emnlp-main.1385>) |
| 49 | 2023 | Proc. 31st ACM Int. Conf. Multimedia (MM) | [A Symbolic Characters Aware Model for Solving Geometry Problems](<https://doi.org/10.1145/3581783.3612570>) |
| 50 | 2024 | Findings Assoc. Comput. Linguist. (ACL) | [LANS: A Layout-Aware Neural Solver for Plane Geometry Problem](<https://doi.org/10.18653/v1/2024.findings-acl.153>) |
| 51 | 2009 | Rev. Symb. Log. | [A Formal System for Euclid's Elements](<https://doi.org/10.1017/S1755020309990098>) |
| 52 | 2026 | Proc. 64th Annu. Meeting Assoc. Comput. Linguist. (ACL), vol. 1, Long Papers | [MathFlow: Enhancing the Perceptual Flow of MLLMs for Visual Mathematical Problems](<https://doi.org/10.18653/v1/2026.acl-long.43>) |
| 53 | 2026 | Proc. 19th Conf. Eur. Chapter Assoc. Comput. Linguist. (EACL), vol. 4, Student Res. Workshop | [Do Multi-Agents Solve Better Than Single? Evaluating Agentic Frameworks for Diagram-Grounded Geometry Problem Solving and Reasoning](<https://doi.org/10.18653/v1/2026.eacl-srw.4>) |
| 54 | 2026 | Proc. AAAI Conf. Artif. Intell. | [Encode Geometric Diagram as Geo-Graph in Geometry Problem Solving](<https://doi.org/10.1609/aaai.v40i23.39020>) |
| 55 | 2026 | arXiv | [GeoFocus: Blending Efficient Global-to-Local Perception for Multimodal Geometry Problem-Solving](<https://arxiv.org/abs/2602.08524v1>) |
| 56 | 2026 | Proc. Int. Conf. Mach. Learn. (ICML) | [Synthesizing Multimodal Geometry Datasets from Scratch and Enabling Visual Alignment via Plotting Code](<https://arxiv.org/abs/2602.18745>) |
| 57 | 2026 | Proc. IEEE/CVF Conf. Comput. Vis. Pattern Recognit. (CVPR) | [GeoTikzBridge: Advancing Multimodal Code Generation for Geometric Perception and Reasoning](<https://arxiv.org/abs/2603.22687>) |

</details>

### Geometric Problem Solving Methods

<details>
<summary>View 154 papers</summary>

| Ref. | Year | Venue | Paper |
| ---: | ---: | --- | --- |
| 3 | 2021 | Proc. 59th Annu. Meeting Assoc. Comput. Linguist. and 11th Int. Joint Conf. Natural Lang. Process. (ACL-IJCNLP), vol. 1, Long Papers | [Inter-GPS: Interpretable Geometry Problem Solving with Formal Language and Symbolic Reasoning](<https://doi.org/10.18653/v1/2021.acl-long.528>) |
| 5 | 2015 | Proc. 24th Int. Joint Conf. Artif. Intell. (IJCAI) | [Automated Geometry Theorem Proving for Human-Readable Proofs](<https://ijcai.org/proceedings/2015/172>) |
| 8 | 2023 | arXiv | [FormalGeo: An Extensible Formalized Framework for Olympiad Geometric Problem Solving](<https://arxiv.org/abs/2310.18021>) |
| 9 | 2024 | Nature | [Solving olympiad geometry without human demonstrations](<https://doi.org/10.1038/s41586-023-06747-5>) |
| 13 | 2025 | Proc. IEEE/CVF Int. Conf. Comput. Vis. (ICCV) | [Pi-GPS: Enhancing Geometry Problem Solving by Unleashing the Power of Diagrammatic Information](<https://doi.org/10.1109/iccv51701.2025.00150>) |
| 15 | 2026 | arXiv | [GeoReform: Reflective Formalization Evolution for Multimodal Geometry Problem Solving](<https://arxiv.org/abs/2610.12391>) |
| 16 | 2026 | Findings Assoc. Comput. Linguist. (EMNLP) | [BiNSGPS: Geometry Problem Solving via Bidirectional Neuro-Symbolic Interaction](<https://doi.org/10.18653/2026.findings-emnlp.174>) |
| 17 | 2024 | arXiv | [Fuse, Reason and Verify: Geometry Problem Solving with Parsed Clauses from Diagram](<https://arxiv.org/abs/2407.07327>) |
| 19 | 2026 | Proc. 64th Annu. Meeting Assoc. Comput. Linguist. (ACL), vol. 1, Long Papers | [Gold-Medal-Level Olympiad Geometry Solving with Efficient Heuristic Auxiliary Constructions](<https://doi.org/10.18653/v1/2026.acl-long.991>) |
| 21 | 2024 | arXiv | [Newclid: A User-Friendly Replacement for AlphaGeometry](<https://arxiv.org/abs/2411.11938>) |
| 22 | 2024 | Symmetry | [FGeo-SSS: A Search-Based Symbolic Solver for Human-like Automated Geometric Reasoning](<https://doi.org/10.3390/sym16040404>) |
| 23 | 2025 | Proc. 13th Int. Conf. Learn. Represent. (ICLR) | [G-LLaVA: Solving Geometric Problem with Multi-Modal Large Language Model](<https://proceedings.iclr.cc/paper_files/paper/2025/hash/09afabe33dc7db66530dea6483b22e5d-Abstract-Conference.html>) |
| 25 | 2025 | Proc. IEEE/CVF Int. Conf. Comput. Vis. (ICCV) | [Integrating Visual Interpretation and Linguistic Reasoning for Geometric Problem Solving](<https://openaccess.thecvf.com/content/ICCV2025/papers/Guo_Integrating_Visual_Interpretation_and_Linguistic_Reasoning_for_Geometric_Problem_Solving_ICCV_2025_paper.pdf>) |
| 26 | 2026 | Proc. ACM Int. Conf. Multimedia (MM) | [Enhancing Geometry Reasoning with Cross-Modal Rewards for Auxiliary Line Construction](<https://doi.org/10.1145/3767308.3836482>) |
| 27 | 2026 | arXiv | [LatentGeo: Learnable Auxiliary Constructions in Latent Space for Multimodal Geometric Reasoning](<https://arxiv.org/abs/2603.12166>) |
| 28 | 2026 | Proc. 14th Int. Conf. Learn. Represent. (ICLR) | [AutoGPS: Automated Geometry Problem Solving via Multimodal Formalization and Deductive Reasoning](<https://proceedings.iclr.cc/paper_files/paper/2026/hash/cd476d01692c508ddf1cb43c6279a704-Abstract-Conference.html>) |
| 33 | 2025 | arXiv | [Towards Geometry Problem Solving in the Large Model Era: A Survey](<https://arxiv.org/abs/2506.02690>) |
| 37 | 2023 | Findings Assoc. Comput. Linguist. (EMNLP) | [Conic10K: A Challenging Math Problem Understanding and Reasoning Dataset](<https://doi.org/10.18653/v1/2023.findings-emnlp.427>) |
| 39 | 2026 | Neural Netw. | [EAGLE: Elevating Geometric Reasoning through LLM-empowered Visual Instruction Tuning](<https://arxiv.org/abs/2408.11397>) |
| 44 | 2025 | Symmetry | [FGeo-Parser: Autoformalization and Solution of Plane Geometric Problems](<https://doi.org/10.3390/sym17010008>) |
| 45 | 2024 | Findings Assoc. Comput. Linguist. (NAACL) | [GOLD: Geometry Problem Solver with Natural Language Description](<https://doi.org/10.18653/v1/2024.findings-naacl.19>) |
| 46 | 2026 | Proc. IEEE/CVF Conf. Comput. Vis. Pattern Recognit. Findings Track (CVPRF) | [Concise Geometric Description as a Bridge: Unleashing the Potential of LLM for Plane Geometry Problem Solving](<https://ieeexplore.ieee.org/document/11698292/>) |
| 48 | 2026 | Proc. Conf. Empirical Methods Natural Lang. Process. (EMNLP) | [RIGOR: Atomic Semantic Normalization and Declarative Constraint Reasoning for Geometry Problem Solving](<https://doi.org/10.18653/2026.emnlp-main.1385>) |
| 49 | 2023 | Proc. 31st ACM Int. Conf. Multimedia (MM) | [A Symbolic Characters Aware Model for Solving Geometry Problems](<https://doi.org/10.1145/3581783.3612570>) |
| 50 | 2024 | Findings Assoc. Comput. Linguist. (ACL) | [LANS: A Layout-Aware Neural Solver for Plane Geometry Problem](<https://doi.org/10.18653/v1/2024.findings-acl.153>) |
| 52 | 2026 | Proc. 64th Annu. Meeting Assoc. Comput. Linguist. (ACL), vol. 1, Long Papers | [MathFlow: Enhancing the Perceptual Flow of MLLMs for Visual Mathematical Problems](<https://doi.org/10.18653/v1/2026.acl-long.43>) |
| 53 | 2026 | Proc. 19th Conf. Eur. Chapter Assoc. Comput. Linguist. (EACL), vol. 4, Student Res. Workshop | [Do Multi-Agents Solve Better Than Single? Evaluating Agentic Frameworks for Diagram-Grounded Geometry Problem Solving and Reasoning](<https://doi.org/10.18653/v1/2026.eacl-srw.4>) |
| 54 | 2026 | Proc. AAAI Conf. Artif. Intell. | [Encode Geometric Diagram as Geo-Graph in Geometry Problem Solving](<https://doi.org/10.1609/aaai.v40i23.39020>) |
| 58 | 1958 | IBM J. Res. Develop. | [Intelligent Behavior in Problem-Solving Machines](<https://doi.org/10.1147/rd.24.0336>) |
| 59 | 2021 | Findings Assoc. Comput. Linguist. (ACL-IJCNLP) | [GeoQA: A Geometric Question Answering Benchmark Towards Multimodal Numerical Reasoning](<https://doi.org/10.18653/v1/2021.findings-acl.46>) |
| 60 | 2025 | Proc. 34th Int. Joint Conf. Artif. Intell. (IJCAI) | [FGeo-HyperGNet: Geometric Problem Solving Integrating FormalGeo Symbolic System and Hypergraph Neural Network](<https://doi.org/10.24963/ijcai.2025/527>) |
| 61 | 2025 | Findings Assoc. Comput. Linguist. (NAACL) | [GeoCoder: Solving Geometry Problems by Generating Modular Code through Vision-Language Models](<https://doi.org/10.18653/v1/2025.findings-naacl.410>) |
| 62 | 2026 | arXiv | [From Symbolic Perception to Logical Deduction: A Framework for Guiding Language Models in Geometric Reasoning](<https://arxiv.org/abs/2609.10335>) |
| 63 | 2026 | arXiv | [MechGeo: Autoformalizing and Proving Euclidean Geometry in Lean 4](<https://arxiv.org/abs/2608.02295>) |
| 64 | 2018 | Handbook of Geometric Constraint Systems Principles | [Computer-Assisted Theorem Proving in Synthetic Geometry](<https://www.research.ed.ac.uk/en/publications/computer-assisted-theorem-proving-in-synthetic-geometry/>) |
| 65 | 2000 | J. Autom. Reason. | [A Deductive Database Approach to Automated Geometry Theorem Proving and Discovering](<https://doi.org/10.1023/A:1006171315513>) |
| 66 | 2023 | Ann. Math. Artif. Intell. | [Towards a geometry deductive database prover](<https://doi.org/10.1007/s10472-023-09839-0>) |
| 67 | 2023 | Electron. Proc. Theor. Comput. Sci. | [A Rule Based Theorem Prover: an Introduction to Proofs in Secondary Schools](<https://doi.org/10.4204/EPTCS.375.3>) |
| 68 | 2017 | Proc. Conf. Empirical Methods Natural Lang. Process. (EMNLP) | [From Textbooks to Knowledge: A Case Study in Harvesting Axiomatic Knowledge from Textbooks to Solve Geometry Problems](<https://doi.org/10.18653/v1/D17-1081>) |
| 69 | 2019 | Comput. Linguist. | [Discourse in Multimedia: A Case Study in Extracting Geometry Knowledge from Textbooks](<https://doi.org/10.1162/coli_a_00360>) |
| 70 | 2025 | Adv. Neural Inf. Process. Syst. | [Causal-R: A Causal-Reasoning Geometry Problem Solver for Optimized Solution Exploration](<https://doi.org/10.52202/085713-3650>) |
| 71 | 2026 | Ann. Math. Artif. Intell. | [Geometry machine revisited](<https://doi.org/10.1007/s10472-026-10016-2>) |
| 72 | 2026 | Mathematics | [An Efficient Automated Geometry Reasoning Method via Knowledge Merging and Semi-Conditional Rules](<https://doi.org/10.3390/math14214038>) |
| 73 | 2020 | Eng. Lett. | [Design an Intelligent Problem Solver in Geometry based on Knowledge Model of Relations](<https://www.engineeringletters.com/issues_v28/issue_4/EL_28_4_17.pdf>) |
| 74 | 2018 | Electron. Proc. Theor. Comput. Sci. | [Improving QED-Tutrix by Automating the Generation of Proofs](<https://doi.org/10.4204/EPTCS.267.3>) |
| 75 | 2019 | J. Symb. Comput. | [Formalization of the arithmetization of Euclidean plane geometry and applications](<https://doi.org/10.1016/j.jsc.2018.04.007>) |
| 76 | 1978 | Scientia Sinica | [On the Decision Problem and the Mechanization of Theorem-Proving in Elementary Geometry](<https://wtw.sjtu.edu.cn/fbwz/2667.html>) |
| 77 | 2024 | Proc. 4th Workshop Math. Reason. AI, NeurIPS | [Wu's Method Boosts Symbolic AI to Rival Silver Medalists and AlphaGeometry to Outperform Gold Medalists at IMO Geometry](<https://arxiv.org/abs/2404.06405>) |
| 78 | 1986 | J. Symb. Comput. | [Using Gröbner Bases to Reason about Geometry Problems](<https://doi.org/10.1016/S0747-7171(86)80007-4>) |
| 79 | 2021 | Electron. Proc. Theor. Comput. Sci. | [Supporting Proving and Discovering Geometric Inequalities in GeoGebra by using Tarski](<https://doi.org/10.4204/EPTCS.352.18>) |
| 80 | 2019 | Rev. Mat. Complut. | [Detecting truth, just on parts](<https://doi.org/10.1007/s13163-018-0286-1>) |
| 81 | 2021 | Mathematics | [Dealing with Degeneracies in Automated Theorem Proving in Geometry](<https://doi.org/10.3390/math9161964>) |
| 82 | 2025 | Ann. Math. Artif. Intell. | [Towards automated proving in solid geometry](<https://doi.org/10.1007/s10472-025-09975-9>) |
| 83 | 1993 | Proc. 8th Annu. IEEE Symp. Logic Comput. Sci. (LICS) | [Automated Production of Traditional Proofs for Constructive Geometry Theorems](<https://www.lfcs.inf.ed.ac.uk/events/lics/1993/ChouGaoZhang-Automatedproduction.html>) |
| 84 | 2012 | J. Autom. Reason. | [The Area Method: A Recapitulation](<https://doi.org/10.1007/s10817-010-9209-7>) |
| 85 | 2021 | Electron. Proc. Theor. Comput. Sci. | [The Area Method in the Wolfram Language](<https://doi.org/10.4204/EPTCS.352.7>) |
| 86 | 1996 | J. Autom. Reason. | [Automated Generation of Readable Proofs with Geometric Invariants. II. Theorem Proving with Full-Angles](<https://doi.org/10.1007/BF00283134>) |
| 87 | 2019 | J. Syst. Sci. Complex. | [Automated Theorem Proving Practice with Null Geometric Algebra](<https://doi.org/10.1007/s11424-019-8354-2>) |
| 88 | 2019 | J. Syst. Sci. Complex. | [Self-evident Automated Proving Based on Point Geometry from the Perspective of Wu's Method Identity](<https://doi.org/10.1007/s11424-019-8350-6>) |
| 89 | 2021 | Sci. Sin. Math. | [An Identity Method for Proving Geometry Theorems Based on Wu's Method](<https://doi.org/10.1360/SSM-2020-0108>) |
| 90 | 2026 | Mathematics | [A Structured Reconstruction of Identity Proofs in Wu's Method for Automated Geometric Theorem Proving](<https://doi.org/10.3390/math14132442>) |
| 91 | 2023 | J. Autom. Reason. | [Self-evident Automated Geometric Theorem Proving Based on Complex Number Identity](<https://doi.org/10.1007/s10817-023-09688-w>) |
| 92 | 2025 | arXiv | [Automated proving in planar geometry based on the complex number identity method and elimination](<https://arxiv.org/abs/2511.14728>) |
| 93 | 2026 | arXiv | [Euclid-Omni: A Unified Neuro-Symbolic Framework for Plane Geometry](<https://arxiv.org/abs/2608.14585>) |
| 94 | 2025 | Proc. Int. Conf. Comput. Aided Verification (CAV) | [PyEuclid: A Versatile Formal Plane Geometry System in Python](<https://doi.org/10.1007/978-3-031-98685-7_20>) |
| 95 | 2025 | J. Mach. Learn. Res. | [Gold-medalist Performance in Solving Olympiad Geometry with AlphaGeometry2](<https://arxiv.org/abs/2502.03544>) |
| 96 | 2024 | Electron. Proc. Theor. Comput. Sci. | [Solving Some Geometry Problems of the Náboj 2023 Contest with Automated Deduction in GeoGebra Discovery](<https://arxiv.org/abs/2401.13703>) |
| 97 | 2017 | Proc. 30th Int. Florida Artif. Intell. Res. Soc. Conf. (FLAIRS) | [Synthesis of Solutions for Shaded Area Geometry Problems](<https://repository.lsu.edu/enviro_sciences_pubs/407/>) |
| 98 | 2022 | Artificial Intelligence in Education: Emerging Technologies, Models and Applications | [Solving Shaded Area Problems by Constructing Equations](<https://doi.org/10.1007/978-981-16-7527-0_8>) |
| 99 | 1998 | Comput.-Aided Des. | [Solving Geometric Constraint Systems. I. A Global Propagation Approach](<https://doi.org/10.1016/S0010-4485(97)00052-3>) |
| 100 | 2017 | J. Exp. Theor. Artif. Intell. | [ArgoTriCS – automated triangle construction solver](<https://doi.org/10.1080/0952813X.2015.1132271>) |
| 101 | 2011 | Proc. 32nd ACM SIGPLAN Conf. Program. Lang. Des. Implement. (PLDI) | [Synthesizing Geometry Constructions](<https://doi.org/10.1145/1993498.1993505>) |
| 102 | 2024 | Electron. Proc. Theor. Comput. Sci. | [Automation of Triangle Ruler-and-Compass Constructions Using Constraint Solvers](<https://doi.org/10.4204/EPTCS.398.10>) |
| 103 | 2025 | Ann. Math. Artif. Intell. | [Automation of triangle straightedge-and-compass constructions using automated planning](<https://doi.org/10.1007/s10472-025-09972-y>) |
| 104 | 2025 | Ann. Math. Artif. Intell. | [Readable automated proofs of ruler and compass constructions](<https://doi.org/10.1007/s10472-025-09971-z>) |
| 105 | 1998 | Comput.-Aided Des. | [Solving Geometric Constraint Systems. II. A Symbolic Approach and Decision of Rc-Constructibility](<https://doi.org/10.1016/S0010-4485(97)00055-9>) |
| 106 | 2019 | J. Symb. Comput. | [Using jointly geometry and algebra to determine RC-constructibility](<https://doi.org/10.1016/j.jsc.2018.04.006>) |
| 107 | 2025 | Proc. 33rd ACM Int. Conf. Multimedia (MM) | [GeoUni: A Unified Model for Generating Geometry Diagrams, Problems and Problem Solutions](<https://doi.org/10.1145/3746027.3754965>) |
| 108 | 2025 | arXiv | [Open Eyes, Then Reason: Fine-grained Visual Mathematical Understanding in MLLMs](<https://arxiv.org/abs/2501.06430>) |
| 109 | 2024 | ICML Workshop on AI for Math (AI4MATH) | [GeomVerse: A Systematic Evaluation of Large Models for Geometric Reasoning](<https://openreview.net/forum?id=1AUbiBrOF1>) |
| 110 | 2023 | Proc. 11th Int. Conf. Learn. Represent. (ICLR) | [Self-Consistency Improves Chain of Thought Reasoning in Language Models](<https://openreview.net/pdf?id=1PL1NIMMrw>) |
| 111 | 2023 | Proc. Conf. Empirical Methods Natural Lang. Process. (EMNLP) | [UniMath: A Foundational and Multimodal Mathematical Reasoner](<https://doi.org/10.18653/v1/2023.emnlp-main.440>) |
| 112 | 2024 | arXiv | [GAPS: Geometry-Aware Problem Solver](<https://arxiv.org/abs/2401.16287>) |
| 113 | 2022 | Proc. Conf. Empirical Methods Natural Lang. Process. (EMNLP) | [UniGeo: Unifying Geometry Logical Reasoning via Reformulating Mathematical Expression](<https://doi.org/10.18653/v1/2022.emnlp-main.218>) |
| 114 | 2024 | Proc. IEEE Int. Conf. Multimedia Expo (ICME) | [Maths: Multimodal Transformer-Based Human-Readable Solver](<https://doi.org/10.1109/icme57554.2024.10687434>) |
| 115 | 2026 | Proc. AAAI Conf. Artif. Intell. | [Look-Back: Implicit Visual Re-focusing in MLLM Reasoning](<https://doi.org/10.1609/aaai.v40i14.38154>) |
| 116 | 2025 | Adv. Neural Inf. Process. Syst. | [MINT-CoT: Enabling Interleaved Visual Tokens in Mathematical Chain-of-Thought Reasoning](<https://doi.org/10.52202/085713-2324>) |
| 117 | 2026 | arXiv | [Learning Where Outcomes Change: Credit-Addressable Reasoning for Multimodal Geometry](<https://arxiv.org/abs/2608.30457>) |
| 118 | 2026 | Adv. Neural Inf. Process. Syst. | [Auxiliary Clues Aware's Geometry Problem Solving](<https://arxiv.org/abs/2611.30617>) |
| 119 | 2026 | Proc. IEEE/CVF Conf. Comput. Vis. Pattern Recognit. (CVPR) | [Geoint-R1: Formalizing Multimodal Geometric Reasoning with Dynamic Auxiliary Constructions](<https://arxiv.org/abs/2508.03173>) |
| 120 | 2026 | arXiv | [GeoMathCode: Understanding Interleaved Math-Code Reasoning for Geometry Problem Solving](<https://arxiv.org/abs/2605.25384>) |
| 121 | 2026 | Proc. 64th Annu. Meeting Assoc. Comput. Linguist. (ACL), vol. 1, Long Papers | [MathCanvas: Intrinsic Visual Chain-of-Thought for Multimodal Mathematical Reasoning](<https://doi.org/10.18653/v1/2026.acl-long.1287>) |
| 122 | 2026 | arXiv | [Beyond Generation and Accuracy: Diagnosing and Enhancing Visual Chain-of-Thought for Geometry Problem Solving](<https://arxiv.org/abs/2609.12606>) |
| 123 | 2025 | Proc. IEEE Int. Conf. Acoust., Speech Signal Process. (ICASSP) | [Diagram Formalization Enhanced Multi-Modal Geometry Problem Solver](<https://doi.org/10.1109/icassp49660.2025.10889286>) |
| 124 | 2025 | Proc. 8th Artif. Intell. Cloud Comput. Conf. | [Structured Multimodal Reasoning for Solving Geometry Word Problems using Large Language Models: An Experimental Evaluation](<https://doi.org/10.1145/3789982.3789995>) |
| 125 | 2026 | Symmetry | [Solving Geometry Problems: A Text–Formula–Image Multimodal Parsing and Fusion Model](<https://doi.org/10.3390/sym18050821>) |
| 126 | 2024 | arXiv | [Describe-then-Reason: Improving Multimodal Mathematical Reasoning through Visual Comprehension Training](<https://arxiv.org/abs/2404.14604>) |
| 127 | 2024 | Proc. 2nd Workshop Large Generative Models Meet Multimodal Appl. | [Geo-LLaVA: A Large Multi-Modal Model for Solving Geometry Math Problems with Meta In-Context Learning](<https://doi.org/10.1145/3688866.3689124>) |
| 128 | 2024 | arXiv | [Improving Multimodal LLMs Ability In Geometry Problem Solving, Reasoning, And Multistep Scoring](<https://arxiv.org/abs/2412.00846>) |
| 129 | 2026 | Findings Assoc. Comput. Linguist. (ACL) | [Answering Cross-Dimensional Geometric Visual Questions by Multi-constraint Spatial Reasoning](<https://doi.org/10.18653/v1/2026.findings-acl.1656>) |
| 130 | 2024 | Proc. 21st Int. Comput. Conf. Wavelet Active Media Technol. Inf. Process. (ICCWAMTIP) | [Geo-Qwen: A Geometry Problem-Solving Method Based on Generative Large Language Models and Heuristic Reasoning](<https://doi.org/10.1109/iccwamtip64812.2024.10873683>) |
| 131 | 2026 | Proc. IEEE/CVF Conf. Comput. Vis. Pattern Recognit. (CVPR) | [ViRC: Enhancing Visual Interleaved Mathematical CoT with Reason Chunking](<https://arxiv.org/abs/2512.14654>) |
| 132 | 2024 | Adv. Neural Inf. Process. Syst. | [Visual Sketchpad: Sketching as a Visual Chain of Thought for Multimodal Language Models](<https://doi.org/10.52202/079017-4423>) |
| 133 | 2026 | Proc. IEEE/CVF Conf. Comput. Vis. Pattern Recognit. (CVPR), Findings | [CodePlot-CoT: Mathematical Visual Reasoning by Thinking with Code-Driven Images](<https://doi.org/10.1109/cvprf71909.2026.00918>) |
| 134 | 2026 | Findings Assoc. Comput. Linguist. (ACL) | [GeometryZero: Advancing Geometry Solving via Group Contrastive Policy Optimization](<https://doi.org/10.18653/v1/2026.findings-acl.1392>) |
| 135 | 2026 | Proc. Int. Conf. Mach. Learn. (ICML) | [How RL Unlocks the Aha Moment in Geometric Interleaved Reasoning](<https://arxiv.org/abs/2603.01070>) |
| 136 | 2025 | Proc. 63rd Annu. Meeting Assoc. Comput. Linguist. (ACL), vol. 1, Long Papers | [MM-Verify: Enhancing Multimodal Reasoning with Chain-of-Thought Verification](<https://doi.org/10.18653/v1/2025.acl-long.689>) |
| 137 | 2026 | Proc. 14th Int. Conf. Learn. Represent. (ICLR) | [VisualPRM400K: An Effective Dataset for Training Multimodal Process Reward Models](<https://proceedings.iclr.cc/paper_files/paper/2026/hash/d68b4e80fd0dd8ac72092b3acd418f75-Abstract-Conference.html>) |
| 138 | 2025 | Adv. Neural Inf. Process. Syst. | [Unlocking Multimodal Mathematical Reasoning via Process Reward Model](<https://doi.org/10.52202/085713-1664>) |
| 139 | 2025 | Proc. IEEE/CVF Int. Conf. Comput. Vis. (ICCV) | [LLaVA-CoT: Let Vision Language Models Reason Step-by-Step](<https://doi.org/10.1109/iccv51701.2025.00202>) |
| 140 | 2025 | arXiv | [PRM-BAS: Enhancing Multimodal Reasoning through PRM-guided Beam Annealing Search](<https://arxiv.org/abs/2504.10222>) |
| 141 | 2026 | Proc. 4th Workshop Adv. Lang. Vis. Res. (ALVR) | [GM-PRM: A Generative Multimodal Process Reward Model for Multimodal Mathematical Reasoning](<https://doi.org/10.18653/v1/2026.alvr-main.11>) |
| 142 | 2023 | Comput. Mater. Contin. | [Solving Algebraic Problems with Geometry Diagrams Using Syntax-Semantics Diagram Understanding](<https://doi.org/10.32604/cmc.2023.041206>) |
| 143 | 2026 | Proc. IEEE/CVF Conf. Comput. Vis. Pattern Recognit. (CVPR) | [Hilbert-Geo: Solving Solid Geometric Problems by Neural-Symbolic Reasoning](<https://arxiv.org/abs/2605.16385>) |
| 144 | 2023 | Adv. Artif. Intell. Mach. Learn. | [EuclidNet: Deep Visual Reasoning for Constructible Problems in Geometry](<https://doi.org/10.54364/AAIML.2023.1152>) |
| 145 | 2022 | Proc. 29th Int. Conf. Comput. Linguist. (COLING) | [An Augmented Benchmark Dataset for Geometric Question Answering through Dual Parallel Text Encoding](<https://aclanthology.org/2022.coling-1.130/>) |
| 146 | 2023 | Proc. 32nd Int. Joint Conf. Artif. Intell. (IJCAI) | [A Multi-Modal Neural Geometric Solver with Textual Clauses Parsed from Diagram](<https://doi.org/10.24963/ijcai.2023/376>) |
| 147 | 2024 | Sci. Rep. | [A geometric neural solving method based on a diagram text information fusion analysis](<https://doi.org/10.1038/s41598-024-83287-6>) |
| 148 | 2023 | Comput. Model. Eng. Sci. | [Solving Geometry Problems via Feature Learning and Contrastive Learning of Multimodal Data](<https://doi.org/10.32604/cmes.2023.023243>) |
| 149 | 2026 | IEEE Access | [Semantic-Driven Cross-Attention Fusion for Enhanced Geometric Problem Solving](<https://doi.org/10.1109/access.2026.3721548>) |
| 150 | 2025 | Proc. 13th Int. Conf. Learn. Represent. (ICLR) | [GeoX: Geometric Problem Solving Through Unified Formalized Vision-Language Pre-training](<https://proceedings.iclr.cc/paper_files/paper/2025/hash/2722a0ccf6acfe3d144fdbb0dedd80b5-Abstract-Conference.html>) |
| 151 | 2026 | Pattern Recognit. | [Reasoning step by step via a neural-symbolic geometry problem solver](<https://doi.org/10.1016/j.patcog.2025.112261>) |
| 152 | 2024 | Proc. 32nd ACM Int. Conf. Multimedia (MM) | [Reason-and-Execute Prompting: Enhancing Multi-Modal Large Language Models for Solving Geometry Questions](<https://doi.org/10.1145/3664647.3681484>) |
| 153 | 2026 | Trans. Mach. Learn. Res. | [Bridging Formal Language with Chain-of-Thought Reasoning to Geometry Problem Solving](<https://openreview.net/forum?id=6eaWuhhdi8>) |
| 154 | 2025 | Proc. AAAI Conf. Artif. Intell. | [GNS: Solving Plane Geometry Problems by Neural-Symbolic Reasoning with Multi-Modal LLMs](<https://doi.org/10.1609/aaai.v39i23.34679>) |
| 155 | 2025 | Proc. 63rd Annu. Meeting Assoc. Comput. Linguist. (ACL), vol. 1, Long Papers | [VisuoThink: Empowering LVLM Reasoning with Multimodal Tree Search](<https://doi.org/10.18653/v1/2025.acl-long.1053>) |
| 156 | 2025 | Findings Assoc. Comput. Linguist. (EMNLP) | [GeoDANO: Geometric VLM with Domain Agnostic Vision Encoder](<https://doi.org/10.18653/v1/2025.findings-emnlp.414>) |
| 157 | 2024 | Proc. 33rd Int. Joint Conf. Artif. Intell. (IJCAI) | [Learning to Solve Geometry Problems via Simulating Human Dual-Reasoning Process](<https://doi.org/10.24963/ijcai.2024/725>) |
| 158 | 2026 | Comput. Mater. Contin. | [KG-HoT: Knowledge-Grounded Hybrid Chain-of-Thought for Geometry Problem Solving](<https://doi.org/10.32604/cmc.2026.080333>) |
| 159 | 2026 | arXiv | [Beyond Symbolic Solving: Multi Chain-of-Thought Voting for Geometric Reasoning in Large Language Models](<https://arxiv.org/abs/2604.00890>) |
| 160 | 2026 | Proc. Conf. Empirical Methods Natural Lang. Process. (EMNLP) | [Reactivating Test-Time Scaling for Plane Geometry Problem Solving](<https://doi.org/10.18653/2026.emnlp-main.487>) |
| 161 | 2025 | arXiv | [GeoSketch: A Neural-Symbolic Approach to Geometric Multimodal Reasoning with Auxiliary Line Construction and Affine Transformation](<https://arxiv.org/abs/2509.22460>) |
| 162 | 2026 | arXiv | [MetaReason: Precise Interleaved Multimodal Reasoning via Editing Meta Information for Solving Geometry Problems](<https://arxiv.org/abs/2608.15006>) |
| 163 | 2021 | Proc. Int. Conf. Intell. Comput. Math. (CICM) | [Learning to Solve Geometric Construction Problems from Images](<https://doi.org/10.1007/978-3-030-81097-9_14>) |
| 164 | 2026 | arXiv | [GeoBuildBench: A Benchmark for Interactive and Executable Geometry Construction from Natural Language](<https://arxiv.org/abs/2605.13167>) |
| 165 | 2026 | arXiv | [Draw2Think: Harnessing Geometry Reasoning through Constraint Engine Interaction](<https://arxiv.org/abs/2605.20743>) |
| 166 | 2023 | Electronics | [Interpretable Geometry Problem Solving Using Improved RetinaNet and Graph Convolutional Network](<https://doi.org/10.3390/electronics12224578>) |
| 167 | 2026 | Proc. Int. Conf. Mach. Learn. (ICML) | [Non-Parametric Structural Priors for Geometry Theorem Prediction](<https://arxiv.org/abs/2603.04852>) |
| 168 | 2023 | Findings Assoc. Comput. Linguist. (ACL) | [GeoDRL: A Self-Learning Framework for Geometry Problem Solving using Reinforcement Learning in Deductive Reasoning](<https://doi.org/10.18653/v1/2023.findings-acl.850>) |
| 169 | 2024 | Symmetry | [FGeo-DRL: Deductive Reasoning for Geometric Problems through Deep Reinforcement Learning](<https://doi.org/10.3390/sym16040437>) |
| 170 | 2024 | arXiv | [Hologram Reasoning for Solving Algebra Problems with Geometry Diagrams](<https://arxiv.org/abs/2408.10592>) |
| 171 | 2024 | Proc. IEEE/CVF Conf. Comput. Vis. Pattern Recognit. (CVPR) | [E-GPS: Explainable Geometry Problem Solving via Top-Down Solver and Bottom-Up Generator](<https://doi.org/10.1109/cvpr52733.2024.01312>) |
| 172 | 2026 | Symmetry | [FGeo-ISRL: A MCTS-Enhanced Deep Reinforcement Learning System for Plane Geometry Problem-Solving via Inverse Search](<https://doi.org/10.3390/sym18040628>) |
| 173 | 2026 | Symmetry | [A Hybrid Framework for Automated Geometric Problem-Solving by Integrating Formal Symbolic Systems and Deep Learning](<https://doi.org/10.3390/sym18040592>) |
| 174 | 2026 | Adv. Neural Inf. Process. Syst. | [Agentic Geometry Problem Solving via Human-like Parallel Bidirectional Reasoning](<https://neurips.cc/virtual/2026/poster/148892>) |
| 175 | 2025 | arXiv | [Seed-Prover: Deep and Broad Reasoning for Automated Theorem Proving](<https://arxiv.org/abs/2507.23726>) |
| 176 | 2026 | Proc. 14th Int. Conf. Learn. Represent. (ICLR) | [Achieving Olympia-Level Geometry Large Language Model Agent via Complexity Boosting Reinforcement Learning](<https://proceedings.iclr.cc/paper_files/paper/2026/hash/4036b46c4ce009433cf739a777d43db0-Abstract-Conference.html>) |
| 177 | 2026 | arXiv | [Dense Neuro-Symbolic Reasoning in a Unified Geometry State](<https://arxiv.org/abs/2610.04280>) |
| 178 | 2025 | arXiv | [GenesisGeo: Technical Report](<https://arxiv.org/abs/2509.21896>) |
| 179 | 2026 | Nat. Mach. Intell. | [Proposing and solving olympiad geometry with guided tree search](<https://doi.org/10.1038/s42256-025-01164-x>) |
| 180 | 2023 | Proc. 19th IEEE Int. Conf. Autom. Sci. Eng. (CASE) | [Geometry Problem Solving Based on Counter-Factual Evolutionary Reasoning](<https://doi.org/10.1109/case56687.2023.10260539>) |
| 181 | 2025 | Proc. 33rd ACM Int. Conf. Multimedia (MM) | [Enhancing the Geometric Problem-Solving Ability of Multimodal LLMs via Symbolic-Neural Integration](<https://doi.org/10.1145/3746027.3754571>) |
| 182 | 2026 | arXiv | [Verifiable Geometry Problem Solving: Solver-Driven Autoformalization and Theorem Proposing](<https://arxiv.org/abs/2606.27926>) |
| 183 | 2026 | Findings Assoc. Comput. Linguist. (EMNLP) | [Reliable Proof Generation with LLMs via Analogical Retrieval and Symbolic Verification: A Case Study in Euclidean Geometry](<https://doi.org/10.18653/2026.findings-emnlp.501>) |

</details>

### Training Data and Model Adaptation

<details>
<summary>View 59 papers</summary>

| Ref. | Year | Venue | Paper |
| ---: | ---: | --- | --- |
| 3 | 2021 | Proc. 59th Annu. Meeting Assoc. Comput. Linguist. and 11th Int. Joint Conf. Natural Lang. Process. (ACL-IJCNLP), vol. 1, Long Papers | [Inter-GPS: Interpretable Geometry Problem Solving with Formal Language and Symbolic Reasoning](<https://doi.org/10.18653/v1/2021.acl-long.528>) |
| 9 | 2024 | Nature | [Solving olympiad geometry without human demonstrations](<https://doi.org/10.1038/s41586-023-06747-5>) |
| 12 | 2022 | Proc. 26th Int. Conf. Pattern Recognit. (ICPR) | [PGDP5K: A Diagram Parsing Dataset for Plane Geometry Problems](<https://ieeexplore.ieee.org/abstract/document/9956397/>) |
| 14 | 2026 | Findings Assoc. Comput. Linguist. (ACL) | [Geoparsing: Diagram Parsing for Plane and Solid Geometry with a Unified Formal Language](<https://doi.org/10.18653/v1/2026.findings-acl.1494>) |
| 23 | 2025 | Proc. 13th Int. Conf. Learn. Represent. (ICLR) | [G-LLaVA: Solving Geometric Problem with Multi-Modal Large Language Model](<https://proceedings.iclr.cc/paper_files/paper/2025/hash/09afabe33dc7db66530dea6483b22e5d-Abstract-Conference.html>) |
| 25 | 2025 | Proc. IEEE/CVF Int. Conf. Comput. Vis. (ICCV) | [Integrating Visual Interpretation and Linguistic Reasoning for Geometric Problem Solving](<https://openaccess.thecvf.com/content/ICCV2025/papers/Guo_Integrating_Visual_Interpretation_and_Linguistic_Reasoning_for_Geometric_Problem_Solving_ICCV_2025_paper.pdf>) |
| 26 | 2026 | Proc. ACM Int. Conf. Multimedia (MM) | [Enhancing Geometry Reasoning with Cross-Modal Rewards for Auxiliary Line Construction](<https://doi.org/10.1145/3767308.3836482>) |
| 27 | 2026 | arXiv | [LatentGeo: Learnable Auxiliary Constructions in Latent Space for Multimodal Geometric Reasoning](<https://arxiv.org/abs/2603.12166>) |
| 39 | 2026 | Neural Netw. | [EAGLE: Elevating Geometric Reasoning through LLM-empowered Visual Instruction Tuning](<https://arxiv.org/abs/2408.11397>) |
| 42 | 2025 | Findings Assoc. Comput. Linguist. (EMNLP) | [GeoPQA: Bridging the Visual Perception Gap in MLLMs for Geometric Reasoning](<https://doi.org/10.18653/v1/2025.findings-emnlp.1400>) |
| 43 | 2022 | Proc. 31st Int. Joint Conf. Artif. Intell. (IJCAI) | [Plane Geometry Diagram Parsing](<https://doi.org/10.24963/ijcai.2022/228>) |
| 44 | 2025 | Symmetry | [FGeo-Parser: Autoformalization and Solution of Plane Geometric Problems](<https://doi.org/10.3390/sym17010008>) |
| 45 | 2024 | Findings Assoc. Comput. Linguist. (NAACL) | [GOLD: Geometry Problem Solver with Natural Language Description](<https://doi.org/10.18653/v1/2024.findings-naacl.19>) |
| 49 | 2023 | Proc. 31st ACM Int. Conf. Multimedia (MM) | [A Symbolic Characters Aware Model for Solving Geometry Problems](<https://doi.org/10.1145/3581783.3612570>) |
| 50 | 2024 | Findings Assoc. Comput. Linguist. (ACL) | [LANS: A Layout-Aware Neural Solver for Plane Geometry Problem](<https://doi.org/10.18653/v1/2024.findings-acl.153>) |
| 55 | 2026 | arXiv | [GeoFocus: Blending Efficient Global-to-Local Perception for Multimodal Geometry Problem-Solving](<https://arxiv.org/abs/2602.08524v1>) |
| 56 | 2026 | Proc. Int. Conf. Mach. Learn. (ICML) | [Synthesizing Multimodal Geometry Datasets from Scratch and Enabling Visual Alignment via Plotting Code](<https://arxiv.org/abs/2602.18745>) |
| 59 | 2021 | Findings Assoc. Comput. Linguist. (ACL-IJCNLP) | [GeoQA: A Geometric Question Answering Benchmark Towards Multimodal Numerical Reasoning](<https://doi.org/10.18653/v1/2021.findings-acl.46>) |
| 60 | 2025 | Proc. 34th Int. Joint Conf. Artif. Intell. (IJCAI) | [FGeo-HyperGNet: Geometric Problem Solving Integrating FormalGeo Symbolic System and Hypergraph Neural Network](<https://doi.org/10.24963/ijcai.2025/527>) |
| 61 | 2025 | Findings Assoc. Comput. Linguist. (NAACL) | [GeoCoder: Solving Geometry Problems by Generating Modular Code through Vision-Language Models](<https://doi.org/10.18653/v1/2025.findings-naacl.410>) |
| 113 | 2022 | Proc. Conf. Empirical Methods Natural Lang. Process. (EMNLP) | [UniGeo: Unifying Geometry Logical Reasoning via Reformulating Mathematical Expression](<https://doi.org/10.18653/v1/2022.emnlp-main.218>) |
| 116 | 2025 | Adv. Neural Inf. Process. Syst. | [MINT-CoT: Enabling Interleaved Visual Tokens in Mathematical Chain-of-Thought Reasoning](<https://doi.org/10.52202/085713-2324>) |
| 137 | 2026 | Proc. 14th Int. Conf. Learn. Represent. (ICLR) | [VisualPRM400K: An Effective Dataset for Training Multimodal Process Reward Models](<https://proceedings.iclr.cc/paper_files/paper/2026/hash/d68b4e80fd0dd8ac72092b3acd418f75-Abstract-Conference.html>) |
| 141 | 2026 | Proc. 4th Workshop Adv. Lang. Vis. Res. (ALVR) | [GM-PRM: A Generative Multimodal Process Reward Model for Multimodal Mathematical Reasoning](<https://doi.org/10.18653/v1/2026.alvr-main.11>) |
| 145 | 2022 | Proc. 29th Int. Conf. Comput. Linguist. (COLING) | [An Augmented Benchmark Dataset for Geometric Question Answering through Dual Parallel Text Encoding](<https://aclanthology.org/2022.coling-1.130/>) |
| 146 | 2023 | Proc. 32nd Int. Joint Conf. Artif. Intell. (IJCAI) | [A Multi-Modal Neural Geometric Solver with Textual Clauses Parsed from Diagram](<https://doi.org/10.24963/ijcai.2023/376>) |
| 150 | 2025 | Proc. 13th Int. Conf. Learn. Represent. (ICLR) | [GeoX: Geometric Problem Solving Through Unified Formalized Vision-Language Pre-training](<https://proceedings.iclr.cc/paper_files/paper/2025/hash/2722a0ccf6acfe3d144fdbb0dedd80b5-Abstract-Conference.html>) |
| 153 | 2026 | Trans. Mach. Learn. Res. | [Bridging Formal Language with Chain-of-Thought Reasoning to Geometry Problem Solving](<https://openreview.net/forum?id=6eaWuhhdi8>) |
| 158 | 2026 | Comput. Mater. Contin. | [KG-HoT: Knowledge-Grounded Hybrid Chain-of-Thought for Geometry Problem Solving](<https://doi.org/10.32604/cmc.2026.080333>) |
| 168 | 2023 | Findings Assoc. Comput. Linguist. (ACL) | [GeoDRL: A Self-Learning Framework for Geometry Problem Solving using Reinforcement Learning in Deductive Reasoning](<https://doi.org/10.18653/v1/2023.findings-acl.850>) |
| 169 | 2024 | Symmetry | [FGeo-DRL: Deductive Reasoning for Geometric Problems through Deep Reinforcement Learning](<https://doi.org/10.3390/sym16040437>) |
| 176 | 2026 | Proc. 14th Int. Conf. Learn. Represent. (ICLR) | [Achieving Olympia-Level Geometry Large Language Model Agent via Complexity Boosting Reinforcement Learning](<https://proceedings.iclr.cc/paper_files/paper/2026/hash/4036b46c4ce009433cf739a777d43db0-Abstract-Conference.html>) |
| 184 | 2021 | Proc. NeurIPS Workshop Math AI Educ. | [GeoRE: A Relation Extraction Dataset for Chinese Geometry Problems](<https://mathai4ed.github.io/papers/papers/paper_6.pdf>) |
| 185 | 2025 | arXiv | [GeoFM: Enhancing Geometric Reasoning of MLLMs via Synthetic Data Generation through Formal Language](<https://arxiv.org/abs/2510.27448>) |
| 186 | 2025 | Symmetry | [FGeo-Eval: Evaluation System for Plane Geometry Problem Solving](<https://doi.org/10.3390/sym17060902>) |
| 187 | 2025 | IEEE Trans. Multimedia | [AutoGeo: Automating Geometric Image Dataset Creation for Enhanced Geometry Understanding](<https://doi.org/10.1109/tmm.2025.3557720>) |
| 188 | 2025 | Proc. Conf. Empirical Methods Natural Lang. Process. (EMNLP) | [Theorem-Validated Reverse Chain-of-Thought Problem Generation for Geometric Reasoning](<https://doi.org/10.18653/v1/2025.emnlp-main.38>) |
| 189 | 2025 | arXiv | [TrustGeoGen: Formal-Verified Data Engine for Trustworthy Multi-modal Geometric Problem Solving](<https://arxiv.org/abs/2504.15780>) |
| 190 | 2026 | arXiv | [VeriGeo: Controllable Geometry Question Generation with Numerical and Analytical Verification](<https://arxiv.org/abs/2606.14176>) |
| 191 | 2025 | arXiv | [GeoThought: A Dataset for Enhancing Mathematical Geometry Reasoning in Vision-Language Models](<https://arxiv.org/abs/2510.21881>) |
| 192 | 2025 | Proc. AAAI Conf. Artif. Intell. | [Math-PUMA: Progressive Upward Multimodal Alignment to Enhance Mathematical Reasoning](<https://doi.org/10.1609/aaai.v39i24.34815>) |
| 193 | 2026 | Adv. Neural Inf. Process. Syst. | [Visual-Advantage On-Policy Distillation for Vision-Language Models](<https://neurips.cc/virtual/2026/poster/149701>) |
| 194 | 2026 | Proc. 14th Int. Conf. Learn. Represent. (ICLR) | [Enhancing Geometric Perception in VLMs via Translator-Guided Reinforcement Learning](<https://proceedings.iclr.cc/paper_files/paper/2026/hash/b2d4051f03a7038a2771dfbbe5c7b54e-Abstract-Conference.html>) |
| 195 | 2025 | Findings Assoc. Comput. Linguist. (ACL) | [Why Vision Language Models Struggle with Visual Arithmetic? Towards Enhanced Chart and Geometry Understanding](<https://doi.org/10.18653/v1/2025.findings-acl.249>) |
| 196 | 2024 | arXiv | [MultiMath: Bridging Visual and Mathematical Reasoning for Large Language Models](<https://arxiv.org/abs/2409.00147>) |
| 197 | 2026 | arXiv | [Thinking with Constructions: A Benchmark and Policy Optimization for Visual-Text Interleaved Geometric Reasoning](<https://arxiv.org/abs/2603.18662>) |
| 198 | 2025 | Adv. Neural Inf. Process. Syst. | [First SFT, Second RL, Third UPT: Continual Improving Multi-Modal LLM Reasoning via Unsupervised Post-Training](<https://doi.org/10.52202/085713-2084>) |
| 199 | 2025 | Proc. 13th Int. Conf. Learn. Represent. (ICLR) | [MAVIS: Mathematical Visual Instruction Tuning with an Automatic Data Engine](<https://proceedings.iclr.cc/paper_files/paper/2025/hash/db36dcad6baee298a34ffca324b84b09-Abstract-Conference.html>) |
| 200 | 2023 | Adv. Neural Inf. Process. Syst. | [Direct Preference Optimization: Your language model is secretly a reward model](<https://doi.org/10.52202/075280-2338>) |
| 201 | 2023 | Knowl. Inf. Syst. | [A Deep Reinforcement Learning Agent for Geometry Online Tutoring](<https://doi.org/10.1007/s10115-022-01804-3>) |
| 202 | 2026 | Proc. 14th Int. Conf. Learn. Represent. (ICLR) | [GPG: A Simple and Strong Reinforcement Learning Baseline for Model Reasoning](<https://proceedings.iclr.cc/paper_files/paper/2026/hash/61715c5379f9061abc9d8efe3f1723e4-Abstract-Conference.html>) |
| 203 | 2026 | Proc. 14th Int. Conf. Learn. Represent. (ICLR) | [Geometric-Mean Policy Optimization](<https://proceedings.iclr.cc/paper_files/paper/2026/hash/44a1f18afd6d5cc34d7e5c3d8a80f63b-Abstract-Conference.html>) |
| 204 | 2026 | Proc. 14th Int. Conf. Learn. Represent. (ICLR) | [Shuffle-R1: Efficient RL Framework for Multimodal Large Language Models via Data-Centric Dynamic Shuffle](<https://proceedings.iclr.cc/paper_files/paper/2026/hash/c520d1cb9108a27c27227ba039229246-Abstract-Conference.html>) |
| 205 | 2025 | Proc. Int. Conf. Mach. Learn. (ICML) | [Bring Reason to Vision: Understanding Perception and Reasoning through Model Merging](<https://arxiv.org/abs/2505.05464>) |
| 206 | 2025 | Adv. Neural Inf. Process. Syst. | [Can MLLMs Absorb Math Reasoning Abilities from LLMs as Free Lunch?](<https://doi.org/10.52202/085713-4361>) |
| 207 | 2026 | Findings Assoc. Comput. Linguist. (EMNLP) | [Transferring Math Reasoning Abilities from LLMs to MLLMs via Causal-Aware Model Merging](<https://doi.org/10.18653/2026.findings-emnlp.1943>) |
| 208 | 2026 | Proc. Int. Conf. Mach. Learn. (ICML) | [FRISM: Fine-Grained Reasoning Injection via Subspace-Level Model Merging for Vision–Language Models](<https://arxiv.org/abs/2601.21187>) |
| 209 | 2026 | Proc. 14th Int. Conf. Learn. Represent. (ICLR) | [OptMerge: Unifying Multimodal LLM Capabilities and Modalities via Model Merging](<https://proceedings.iclr.cc/paper_files/paper/2026/hash/64741c1e80cc3bbed205b1c2b040dfa8-Abstract-Conference.html>) |
| 210 | 2026 | Proc. IEEE/CVF Conf. Comput. Vis. Pattern Recognit. (CVPR), Findings | [Towards Efficient Multimodal Unified Reasoning Model via Model Merging](<https://openaccess.thecvf.com/content/CVPR2026F/papers/Yin_Towards_Efficient_Multimodal_Unified_Reasoning_Model_via_Model_Merging_CVPRF_2026_paper.pdf>) |

</details>

### Evaluation of Multimodal Geometric Problem Solving

<details>
<summary>View 67 papers</summary>

| Ref. | Year | Venue | Paper |
| ---: | ---: | --- | --- |
| 3 | 2021 | Proc. 59th Annu. Meeting Assoc. Comput. Linguist. and 11th Int. Joint Conf. Natural Lang. Process. (ACL-IJCNLP), vol. 1, Long Papers | [Inter-GPS: Interpretable Geometry Problem Solving with Formal Language and Symbolic Reasoning](<https://doi.org/10.18653/v1/2021.acl-long.528>) |
| 8 | 2023 | arXiv | [FormalGeo: An Extensible Formalized Framework for Olympiad Geometric Problem Solving](<https://arxiv.org/abs/2310.18021>) |
| 10 | 2024 | Proc. 12th Int. Conf. Learn. Represent. (ICLR) | [MathVista: Evaluating Mathematical Reasoning of Foundation Models in Visual Contexts](<https://proceedings.iclr.cc/paper_files/paper/2024/hash/663bce02a0050c4a11f1eb8a7f1429d3-Abstract-Conference.html>) |
| 11 | 2024 | Proc. Eur. Conf. Comput. Vis. (ECCV) | [MATHVERSE: Does Your Multi-modal LLM Truly See the Diagrams in Visual Math Problems?](<https://doi.org/10.1007/978-3-031-73242-3_10>) |
| 12 | 2022 | Proc. 26th Int. Conf. Pattern Recognit. (ICPR) | [PGDP5K: A Diagram Parsing Dataset for Plane Geometry Problems](<https://ieeexplore.ieee.org/abstract/document/9956397/>) |
| 14 | 2026 | Findings Assoc. Comput. Linguist. (ACL) | [Geoparsing: Diagram Parsing for Plane and Solid Geometry with a Unified Formal Language](<https://doi.org/10.18653/v1/2026.findings-acl.1494>) |
| 18 | 2025 | arXiv | [GeoSense: Evaluating Identification and Application of Geometric Principles in Multimodal Reasoning](<https://arxiv.org/abs/2504.12597>) |
| 20 | 2026 | Proc. 64th Annu. Meeting Assoc. Comput. Linguist. (ACL), vol. 1, Long Papers | [GeoLaux: A Benchmark for Evaluating MLLMs' Geometry Performance on Long-Step Problems Requiring Auxiliary Lines](<https://doi.org/10.18653/v1/2026.acl-long.1137>) |
| 23 | 2025 | Proc. 13th Int. Conf. Learn. Represent. (ICLR) | [G-LLaVA: Solving Geometric Problem with Multi-Modal Large Language Model](<https://proceedings.iclr.cc/paper_files/paper/2025/hash/09afabe33dc7db66530dea6483b22e5d-Abstract-Conference.html>) |
| 24 | 2024 | Findings Assoc. Comput. Linguist. (EMNLP) | [Math-LLaVA: Bootstrapping Mathematical Reasoning for Multimodal Large Language Models](<https://doi.org/10.18653/v1/2024.findings-emnlp.268>) |
| 28 | 2026 | Proc. 14th Int. Conf. Learn. Represent. (ICLR) | [AutoGPS: Automated Geometry Problem Solving via Multimodal Formalization and Deductive Reasoning](<https://proceedings.iclr.cc/paper_files/paper/2026/hash/cd476d01692c508ddf1cb43c6279a704-Abstract-Conference.html>) |
| 36 | 2025 | Adv. Neural Inf. Process. Syst., Datasets and Benchmarks Track | [SolidGeo: Measuring Multimodal Spatial Math Reasoning in Solid Geometry](<https://doi.org/10.52202/085713-2128>) |
| 38 | 2026 | Proc. IEEE/CVF Conf. Comput. Vis. Pattern Recognit. (CVPR) | [GGBench: A Geometric Generative Reasoning Benchmark for Unified Multimodal Models](<https://arxiv.org/abs/2511.11134>) |
| 41 | 2026 | Findings Assoc. Comput. Linguist. (EMNLP) | [CapGeo-Bench: Decoupling Visual Perception from Reasoning and Evaluating Geometric Understanding](<https://doi.org/10.18653/2026.findings-emnlp.1062>) |
| 42 | 2025 | Findings Assoc. Comput. Linguist. (EMNLP) | [GeoPQA: Bridging the Visual Perception Gap in MLLMs for Geometric Reasoning](<https://doi.org/10.18653/v1/2025.findings-emnlp.1400>) |
| 59 | 2021 | Findings Assoc. Comput. Linguist. (ACL-IJCNLP) | [GeoQA: A Geometric Question Answering Benchmark Towards Multimodal Numerical Reasoning](<https://doi.org/10.18653/v1/2021.findings-acl.46>) |
| 109 | 2024 | ICML Workshop on AI for Math (AI4MATH) | [GeomVerse: A Systematic Evaluation of Large Models for Geometric Reasoning](<https://openreview.net/forum?id=1AUbiBrOF1>) |
| 110 | 2023 | Proc. 11th Int. Conf. Learn. Represent. (ICLR) | [Self-Consistency Improves Chain of Thought Reasoning in Language Models](<https://openreview.net/pdf?id=1PL1NIMMrw>) |
| 113 | 2022 | Proc. Conf. Empirical Methods Natural Lang. Process. (EMNLP) | [UniGeo: Unifying Geometry Logical Reasoning via Reformulating Mathematical Expression](<https://doi.org/10.18653/v1/2022.emnlp-main.218>) |
| 122 | 2026 | arXiv | [Beyond Generation and Accuracy: Diagnosing and Enhancing Visual Chain-of-Thought for Geometry Problem Solving](<https://arxiv.org/abs/2609.12606>) |
| 137 | 2026 | Proc. 14th Int. Conf. Learn. Represent. (ICLR) | [VisualPRM400K: An Effective Dataset for Training Multimodal Process Reward Models](<https://proceedings.iclr.cc/paper_files/paper/2026/hash/d68b4e80fd0dd8ac72092b3acd418f75-Abstract-Conference.html>) |
| 138 | 2025 | Adv. Neural Inf. Process. Syst. | [Unlocking Multimodal Mathematical Reasoning via Process Reward Model](<https://doi.org/10.52202/085713-1664>) |
| 145 | 2022 | Proc. 29th Int. Conf. Comput. Linguist. (COLING) | [An Augmented Benchmark Dataset for Geometric Question Answering through Dual Parallel Text Encoding](<https://aclanthology.org/2022.coling-1.130/>) |
| 146 | 2023 | Proc. 32nd Int. Joint Conf. Artif. Intell. (IJCAI) | [A Multi-Modal Neural Geometric Solver with Textual Clauses Parsed from Diagram](<https://doi.org/10.24963/ijcai.2023/376>) |
| 150 | 2025 | Proc. 13th Int. Conf. Learn. Represent. (ICLR) | [GeoX: Geometric Problem Solving Through Unified Formalized Vision-Language Pre-training](<https://proceedings.iclr.cc/paper_files/paper/2025/hash/2722a0ccf6acfe3d144fdbb0dedd80b5-Abstract-Conference.html>) |
| 160 | 2026 | Proc. Conf. Empirical Methods Natural Lang. Process. (EMNLP) | [Reactivating Test-Time Scaling for Plane Geometry Problem Solving](<https://doi.org/10.18653/2026.emnlp-main.487>) |
| 164 | 2026 | arXiv | [GeoBuildBench: A Benchmark for Interactive and Executable Geometry Construction from Natural Language](<https://arxiv.org/abs/2605.13167>) |
| 186 | 2025 | Symmetry | [FGeo-Eval: Evaluation System for Plane Geometry Problem Solving](<https://doi.org/10.3390/sym17060902>) |
| 192 | 2025 | Proc. AAAI Conf. Artif. Intell. | [Math-PUMA: Progressive Upward Multimodal Alignment to Enhance Mathematical Reasoning](<https://doi.org/10.1609/aaai.v39i24.34815>) |
| 194 | 2026 | Proc. 14th Int. Conf. Learn. Represent. (ICLR) | [Enhancing Geometric Perception in VLMs via Translator-Guided Reinforcement Learning](<https://proceedings.iclr.cc/paper_files/paper/2026/hash/b2d4051f03a7038a2771dfbbe5c7b54e-Abstract-Conference.html>) |
| 199 | 2025 | Proc. 13th Int. Conf. Learn. Represent. (ICLR) | [MAVIS: Mathematical Visual Instruction Tuning with an Automatic Data Engine](<https://proceedings.iclr.cc/paper_files/paper/2025/hash/db36dcad6baee298a34ffca324b84b09-Abstract-Conference.html>) |
| 211 | 2024 | Proc. 4th Workshop Math. Reason. AI, NeurIPS | [Formal Representation and Solution of Plane Geometric Problems](<https://formalgeo.github.io/papers/zhang2024formal.pdf>) |
| 212 | 2024 | Findings Assoc. Comput. Linguist. (ACL) | [GeoEval: Benchmark for Evaluating LLMs and Multi-Modal Models on Geometry Problem-Solving](<https://doi.org/10.18653/v1/2024.findings-acl.73>) |
| 213 | 2026 | Findings Assoc. Comput. Linguist. (EMNLP) | [Do MLLMs Really Understand Space? A Mathematical Spatial Reasoning Evaluation](<https://doi.org/10.18653/2026.findings-emnlp.1292>) |
| 214 | 2026 | Proc. Conf. Empirical Methods Natural Lang. Process. (EMNLP) | [GeoChallenge-90K: A Multi-Answer Multiple-Choice Benchmark for Diagram-Grounded Geometric Reasoning](<https://doi.org/10.18653/2026.emnlp-main.2583>) |
| 215 | 2024 | Adv. Neural Inf. Process. Syst., Datasets and Benchmarks Track | [Measuring Multimodal Mathematical Reasoning with MATH-Vision Dataset](<https://doi.org/10.52202/079017-3014>) |
| 216 | 2024 | Proc. 62nd Annu. Meeting Assoc. Comput. Linguist. (ACL), vol. 1, Long Papers | [OlympiadBench: A Challenging Benchmark for Promoting AGI with Olympiad-Level Bilingual Multimodal Scientific Problems](<https://doi.org/10.18653/v1/2024.acl-long.211>) |
| 217 | 2025 | Proc. IEEE/CVF Conf. Comput. Vis. Pattern Recognit. (CVPR) | [MV-MATH: Evaluating Multimodal Math Reasoning in Multi-Visual Contexts](<https://doi.org/10.1109/cvpr52734.2025.01820>) |
| 218 | 2025 | Proc. 31st Int. Conf. Comput. Linguist. (COLING) | [CMMaTH: A Chinese Multi-modal Math Skill Evaluation Benchmark for Foundation Models](<https://arxiv.org/abs/2407.12023>) |
| 219 | 2025 | Proc. 14th Int. Joint Conf. Natural Lang. Process. and 4th Conf. Asia-Pacific Chapter Assoc. Comput. Linguist. (IJCNLP-AACL), Findings | [mmJEE-Eval: A Bilingual Multimodal Benchmark for Evaluating Scientific Reasoning in Vision-Language Models](<https://doi.org/10.18653/v1/2025.findings-ijcnlp.140>) |
| 220 | 2025 | Proc. 13th Int. Conf. Learn. Represent. (ICLR) | [DynaMath: A Dynamic Visual Benchmark for Evaluating Mathematical Reasoning Robustness of Vision Language Models](<https://proceedings.iclr.cc/paper_files/paper/2025/hash/78b248ea6f627431bba5029d92be8a3d-Abstract-Conference.html>) |
| 221 | 2025 | Proc. Conf. Nations Americas Chapter Assoc. Comput. Linguist., Hum. Lang. Technol. (NAACL-HLT), vol. 1, Long Papers | [Are Multimodal LLMs Robust Against Adversarial Perturbations? RoMMath: A Systematic Evaluation on Multimodal Math Reasoning](<https://doi.org/10.18653/v1/2025.naacl-long.582>) |
| 222 | 2026 | Proc. 14th Int. Conf. Learn. Represent. (ICLR) | [VisioMath: Benchmarking Figure-based Mathematical Reasoning in LMMs](<https://proceedings.iclr.cc/paper_files/paper/2026/hash/8bc74514d554a90c996576f6c373f5f3-Abstract-Conference.html>) |
| 223 | 2025 | Adv. Neural Inf. Process. Syst. | [MathArena: Evaluating LLMs on Uncontaminated Math Competitions](<https://doi.org/10.52202/085713-0679>) |
| 224 | 2025 | arXiv | [Qwen2.5-VL Technical Report](<https://arxiv.org/abs/2502.13923>) |
| 225 | 2025 | arXiv | [Qwen3-VL Technical Report](<https://arxiv.org/abs/2511.21631>) |
| 226 | 2026 | Proc. IEEE/CVF Conf. Comput. Vis. Pattern Recognit. (CVPR) | [All Roads Lead to Rome: Incentivizing Divergent Thinking in Vision-Language Models](<https://arxiv.org/abs/2604.00479>) |
| 227 | 2024 | arXiv | [Expanding Performance Boundaries of Open-Source Multimodal Models with Model, Data, and Test-Time Scaling](<https://arxiv.org/abs/2412.05271>) |
| 228 | 2025 | arXiv | [VisualToolAgent (VisTA): A Reinforcement Learning Framework for Visual Tool Selection](<https://arxiv.org/abs/2505.20289>) |
| 229 | 2025 | Proc. Conf. Lang. Model. (COLM) | [VisOnlyQA: Large Vision Language Models Still Struggle with Visual Perception of Geometric Information](<https://arxiv.org/abs/2412.00947>) |
| 230 | 2024 | arXiv | [Euclid: Supercharging Multimodal LLMs with Synthetic High-Fidelity Visual Descriptions](<https://arxiv.org/abs/2412.08737>) |
| 231 | 2026 | Proc. Int. Conf. Mach. Learn. (ICML) | [GePBench: Evaluating Fundamental Geometric Perception for Multimodal Large Language Models](<https://arxiv.org/abs/2412.21036>) |
| 232 | 2026 | Proc. 14th Int. Conf. Learn. Represent. (ICLR) | [Math Blind: Failures in Diagram Understanding Undermine Reasoning in MLLMs](<https://proceedings.iclr.cc/paper_files/paper/2026/hash/c9d9659d1d960b53e8121469ef1f2df5-Abstract-Conference.html>) |
| 233 | 2025 | Findings Assoc. Comput. Linguist. (ACL) | [Forgotten Polygons: Multimodal Large Language Models are Shape-Blind](<https://doi.org/10.18653/v1/2025.findings-acl.620>) |
| 234 | 2026 | Proc. 40th AAAI Conf. Artif. Intell. (AAAI) | [NoReGeo: Non-Reasoning Geometry Benchmark](<https://doi.org/10.1609/aaai.v40i23.38960>) |
| 235 | 2026 | Proc. Int. Conf. Mach. Learn. (ICML) | [Are VLMs Seeing or Just Saying? Uncovering the Illusion of Visual Re-examination](<https://arxiv.org/abs/2605.15864>) |
| 236 | 2026 | Proc. AAAI Conf. Artif. Intell. | [Explain with Visual Keypoints Like a Real Mentor! A Benchmark for Multimodal Solution Explanation](<https://doi.org/10.1609/aaai.v40i38.40544>) |
| 237 | 2025 | Proc. 63rd Annu. Meeting Assoc. Comput. Linguist. (ACL), vol. 1, Long Papers | [We-Math: Does Your Large Multimodal Model Achieve Human-like Mathematical Reasoning?](<https://doi.org/10.18653/v1/2025.acl-long.983>) |
| 238 | 2026 | Proc. 64th Annu. Meeting Assoc. Comput. Linguist. (ACL), vol. 1, Long Papers | [VisAidMath: Benchmarking Visual-Aided Mathematical Reasoning](<https://doi.org/10.18653/v1/2026.acl-long.1719>) |
| 239 | 2025 | arXiv | [MATP-BENCH: Can MLLM Be a Good Automated Theorem Prover for Multimodal Problems?](<https://arxiv.org/abs/2506.06034>) |
| 240 | 2024 | Findings Assoc. Comput. Linguist. (EMNLP) | [MM-MATH: Advancing Multimodal Math Evaluation with Process Evaluation and Fine-grained Classification](<https://aclanthology.org/2024.findings-emnlp.73/>) |
| 241 | 2025 | Proc. 13th Int. Conf. Learn. Represent. (ICLR) | [Is Your Model Really A Good Math Reasoner? Evaluating Mathematical Reasoning with Checklist](<https://proceedings.iclr.cc/paper_files/paper/2025/hash/54d2d38a56a74387d5916ee40e462295-Abstract-Conference.html>) |
| 242 | 2026 | Findings Assoc. Comput. Linguist. (ACL) | [ErrorRadar: Benchmarking Complex Mathematical Reasoning of Multimodal Large Language Models Via Error Detection](<https://doi.org/10.18653/v1/2026.findings-acl.1217>) |
| 243 | 2025 | Proc. 63rd Annu. Meeting Assoc. Comput. Linguist. (ACL), vol. 1, Long Papers | [ProcessBench: Identifying Process Errors in Mathematical Reasoning](<https://doi.org/10.18653/v1/2025.acl-long.50>) |
| 244 | 2025 | Proc. 63rd Annu. Meeting Assoc. Comput. Linguist. (ACL), vol. 1, Long Papers | [PRMBench: A Fine-grained and Challenging Benchmark for Process-Level Reward Models](<https://doi.org/10.18653/v1/2025.acl-long.1230>) |
| 245 | 2026 | Proc. 14th Int. Conf. Learn. Represent. (ICLR) | [Reliable Fine-Grained Evaluation of Natural Language Math Proofs](<https://proceedings.iclr.cc/paper_files/paper/2026/hash/764d4fc73ab69289b1e10f15089274f3-Abstract-Conference.html>) |
| 246 | 2026 | Proc. 14th Int. Conf. Learn. Represent. (ICLR) | [GeoBench: Rethinking Multimodal Geometric Problem-Solving via Hierarchical Evaluation](<https://proceedings.iclr.cc/paper_files/paper/2026/hash/0c1e94af650f5c74b1f3da467c2308c2-Abstract-Conference.html>) |

</details>

### Additional References

<details>
<summary>View 10 papers</summary>

| Ref. | Year | Venue | Paper |
| ---: | ---: | --- | --- |
| 4 | 1985 | Proc. 9th Int. Joint Conf. Artif. Intell. (IJCAI) | [The Geometry Tutor](<https://ijcai.org/proceedings/1985/0001.pdf>) |
| 6 | 2005 | J. Comput. Inf. Sci. Eng. | [Constraint-Based Computer-Aided Design](<https://doi.org/10.1115/1.1979508>) |
| 7 | 2005 | Comput.-Aided Des. Appl. | [A Brief on Constraint Solving](<https://doi.org/10.1080/16864360.2005.10738330>) |
| 29 | 2023 | Proc. 61st Annu. Meeting Assoc. Comput. Linguist. (ACL), vol. 1, Long Papers | [A Survey of Deep Learning for Mathematical Reasoning](<https://doi.org/10.18653/v1/2023.acl-long.817>) |
| 30 | 2026 | ACM Comput. Surv. | [A Survey on Large Language Models for Mathematical Reasoning](<https://doi.org/10.1145/3786333>) |
| 31 | 2025 | Findings Assoc. Comput. Linguist. (ACL) | [A Survey of Mathematical Reasoning in the Era of Multimodal Large Language Model: Benchmark, Method & Challenges](<https://doi.org/10.18653/v1/2025.findings-acl.614>) |
| 32 | 2026 | Proc. 64th Annu. Meeting Assoc. Comput. Linguist. (ACL) | [A Survey of Multimodal Mathematical Reasoning: From Perception, Alignment to Reasoning](<https://aclanthology.org/2026.acl-long.1961/>) |
| 34 | 2026 | Findings Assoc. Comput. Linguist. (EACL) | [Plane Geometry Problem Solving with Multi-modal Reasoning: A Survey](<https://doi.org/10.18653/v1/2026.findings-eacl.7>) |
| 35 | 2026 | Proc. 64th Annu. Meeting Assoc. Comput. Linguist. (ACL), vol. 1, Long Papers | [A Survey of Deep Learning for Geometry Problem Solving](<https://doi.org/10.18653/v1/2026.acl-long.1829>) |
| 247 | 2026 | Math. Comput. Appl. | [A Rocq-Based Formalization of Hilbert's Geometry: Building a Reusable Foundation for 3D Perpendicularity Theory and Verification](<https://doi.org/10.3390/mca31010025>) |

</details>

## Citation

```bibtex
@unpublished{liu_mgps_survey,
  title  = {Fidelity and Validity in Multimodal Geometric Problem Solving:
            A Survey},
  author = {Liu, Zhixin and Su, Tonghua and Li, Songze and Wang, Qiufeng
            and Wang, Peijie and Liu, Guopeng and Liu, Cheng-Lin},
  note   = {Manuscript}
}
```

## Contact

Corresponding author [Tonghua Su](https://homepage.hit.edu.cn/tonghuasu).

[Deployment and updates (中文)](DEPLOY_ZH.md)
