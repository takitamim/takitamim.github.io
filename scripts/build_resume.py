"""Build the public resume with ReportLab: python scripts/build_resume.py."""
from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, KeepTogether
from reportlab.lib.pagesizes import A4

ROOT = Path(__file__).resolve().parents[1]
INK = colors.HexColor('#18251d')
GREEN = colors.HexColor('#31583c')
MUTED = colors.HexColor('#4d5951')
styles = {
 'name': ParagraphStyle('name', fontName='Helvetica-Bold', fontSize=27, leading=31, textColor=INK, spaceAfter=6),
 'tag': ParagraphStyle('tag', fontName='Helvetica', fontSize=11, leading=15, textColor=GREEN, spaceAfter=8),
 'contact': ParagraphStyle('contact', fontName='Helvetica', fontSize=9, leading=13, textColor=MUTED, spaceAfter=3),
 'section': ParagraphStyle('section', fontName='Helvetica-Bold', fontSize=11.5, leading=15, textColor=GREEN, spaceBefore=10, spaceAfter=6, keepWithNext=True),
 'title': ParagraphStyle('title', fontName='Helvetica-Bold', fontSize=10.3, leading=14, textColor=INK, spaceBefore=5, spaceAfter=3, keepWithNext=True),
 'meta': ParagraphStyle('meta', fontName='Helvetica', fontSize=9, leading=12, textColor=MUTED, spaceAfter=5, keepWithNext=True),
 'body': ParagraphStyle('body', fontName='Helvetica', fontSize=9.6, leading=13, textColor=INK, spaceAfter=4),
 'bullet': ParagraphStyle('bullet', fontName='Helvetica', fontSize=9.6, leading=13, textColor=INK, leftIndent=11, firstLineIndent=-8, spaceAfter=3),
}
story=[]
def p(text, style='body'): story.append(Paragraph(text, styles[style]))
def section(text): p(text.upper(), 'section')
def role(title, meta, bullets):
    p(title,'title'); p(meta,'meta')
    for text in bullets: p('- '+text,'bullet')
def link(url, label): return f'<link href="{url}" color="#31583c">{label}</link>'

p('Taki Tamim','name')
p('Software Engineer | AI Researcher | Computer Vision','tag')
p('Bangladesh | '+link('mailto:takitamim.12@gmail.com','takitamim.12@gmail.com')+' | +880 1865-270380','contact')
p(link('https://takitamim.github.io/','takitamim.github.io')+' | '+link('https://github.com/takitamim','github.com/takitamim'),'contact')
p(link('https://www.linkedin.com/in/taki-tamim-5193a72a8/','linkedin.com/in/taki-tamim-5193a72a8'),'contact')
section('Professional Profile')
p('Software engineer with experience in Python backend development, REST APIs, payment integrations and applied AI. Research spans neural video compression, medical image segmentation and multimodal verification. M.Sc. student in Computer Science &amp; Engineering at RUET and co-founder of Aero-Venom, combining technical implementation with team leadership.')
section('Professional Experience')
role('Junior Software Engineer | Orbeetal','March 2026 - Present',[
 'Architected a RESTful backend and marketplace platform using Django REST Framework.',
 'Integrated payment gateways and real-time push notifications; resolved Swagger documentation schemas to support front-end API integration.'
])
role('Industrial Attachment | Brain Station 23','March 2025',[
 'Collaborated in a cross-functional Agile/Scrum team during software development sprints.',
 'Developed a traffic-sign detection model with 84% reported accuracy and deployed an interactive Streamlit application.'
])
role('AI Apprentice | Intelsense.ai','August 2024 - February 2025',[
 'Built OCR pipelines to extract structured text from unformatted document images and reduce manual data-entry effort.'
])
section('Education')
p('Rajshahi University of Engineering &amp; Technology (RUET)','title')
p('M.Sc. in Computer Science &amp; Engineering | October 2026 - Present')
p('B.Sc. in Computer Science &amp; Engineering | March 2022 - August 2026<br/>CGPA: 3.74 / 4.00')
section('Technical Skills')
p('<b>Backend:</b> Python, Django, Django REST Framework, FastAPI, PostgreSQL, SQL, REST APIs, Firebase')
p('<b>AI and research:</b> PyTorch, OpenCV, Torchaudio, computer vision, OCR, U-Net, ConvLSTM, ResNet50, CRN, model ensembles, CUDA')
p('<b>Engineering:</b> C/C++, MATLAB, Git, Linux, HTML/CSS, Bootstrap, Streamlit, FFMPEG, VVC/H.266, Agile/Scrum')
section('Selected Software Project')
p('Census Automation System | Django, PostgreSQL, Bootstrap','title')
p('Led full-stack development of demographic data collection, validation and record-update workflows; built an administration dashboard and deployed with Gunicorn on Render. '+link('https://github.com/takitamim/Census_Automation_System','Source code'))

story.append(PageBreak())
p('Taki Tamim','name')
p('Research, projects and leadership','tag')
section('Research & Publications')
p('PATU-Net | Published, ICCIT 2025 | First author','title')
p('<b>Taki Tamim</b> and Md. Sozib Hossain. "A Novel Approach of Skin Lesions Segmentation Using Hybrid Polar-Attention Transformer U-Net (PATU-Net) from Dermoscopic Images." ICCIT 2025, pp. 5740-5745.')
p(link('https://doi.org/10.1109/ICCIT68739.2025.11491071','DOI: 10.1109/ICCIT68739.2025.11491071'),'meta')
p('Completed the technical implementation, experiments and paper writing. Developed the model, polar-coordinate pipeline and combined loss. The final paper reports test Dice 0.9351 on ISIC-2018 with a four-model ensemble, test-time augmentation and MC Dropout.')
p('MAGE-SBF | Accepted, ICCIT 2026 | Second author','title')
p('Khandoker Sefayet Alam, <b>Taki Tamim</b>, and Barshon Sen. "MAGE-SBF: Leakage-Audited Similarity-Boosted Fusion for Out-of-Context Image-Caption Detection." Accepted; camera-ready submission completed. Not yet published.')
p('<b>Contribution:</b> Primarily paper writing; technical investigation was led by the first author. The joint study reports 87.43% AUROC on NewsCLIPpings OOC detection and 84.21% on MMFakeBench original-versus-distorted detection, with 500 validation pairs used for adaptation.')
p('Neural Video Compression | Undergraduate thesis','title')
p('August 2025 - August 2026 | Supervisor: Md. Zahirul Islam, CSE, RUET','meta')
p('Designed a 3.4M-parameter U-Net-ConvLSTM predictor and built a 20,000-sample Inter4K dataset. Evaluated 13 JVET sequences with VTM; reported 6-7% bitrate reduction, -5.36% BD-BR and 8.51% encoding-time savings. '+link('https://github.com/takitamim/Thesis-On-Video-Compression-using-GenAI','Code and evaluation'))
section('Selected AI Project')
p('Deep Learning Speech Enhancement | December 2025 - February 2026','title')
p('Designed a lightweight CRN with complex-mask prediction for edge inference, reporting a 25% reduction in inference time. Built a 50+ hour training dataset from LibriSpeech and MUSAN using PyTorch, Torchaudio and FFMPEG.')
section('Leadership & Achievements')
p('Co-founder, Manager &amp; Computer Vision Engineer | Aero-Venom','title')
p('2024 - Present | RUET-centered aerial robotics team','meta')
p('- Led team operations, corporate pitches and grant-acquisition activities.','bullet')
p('- Built YOLOv8 + KCF tracking with PID visual servoing on Raspberry Pi 5 + Hailo-8L; worked on QR perception and no-fly-zone avoidance.','bullet')
p('- <b>NAGC 2026:</b> Team runner-up, Fixed-Wing UAV category, November 2026.','bullet')
p('- <b>TEKNOFEST 2026:</b> Passed Technical Qualification Form and Critical Design Report stages with Aero-Venom.','bullet')
p('- <b>IEEE Signal Processing Cup 2026:</b> Passed Phase 1 and submitted the Phase 2 technical paper with Team RUET-MSCCP.','bullet')
section('Certifications & Training')
p('Machine Learning Specialization, DeepLearning.AI / Stanford (December 2024); 80-hour PHP/Laravel EDGE training, RUET (February 2025); four Google data analytics courses (2023); University of Michigan Python coursework (April 2023).')

def footer(canvas, doc):
    canvas.setStrokeColor(colors.HexColor('#ccd4cc'))
    canvas.line(42,35,A4[0]-42,35)
    canvas.setFont('Helvetica',8)
    canvas.setFillColor(MUTED)
    canvas.drawString(42,23,'Taki Tamim | takitamim.github.io | Updated 8 December 2026')
    canvas.drawRightString(A4[0]-42,23,str(doc.page))

doc=SimpleDocTemplate(str(ROOT/'assets/Taki_Tamim_Resume.pdf'), pagesize=A4,
    leftMargin=42,rightMargin=42,topMargin=34,bottomMargin=46,
    title='Taki Tamim - Professional Resume',author='Taki Tamim',
    subject='Software engineering, applied AI research and professional experience')
doc.build(story,onFirstPage=footer,onLaterPages=footer)
print('Built assets/Taki_Tamim_Resume.pdf')
