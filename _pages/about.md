---
permalink: /
author_profile: true
---

# <span aria-hidden="true">👋</span> About Me
{: #about-me }

Hi! I’m Zijie Jin, a Ph.D. candidate at the [School of Computer Science](https://scs.bupt.edu.cn/), Beijing University of Posts and Telecommunications (BUPT), supervised by [Shuai Zhao](https://teacher.bupt.edu.cn/zhaoshuai). Before that, I received my B.Eng. degree in Automation from the [School of Automation and Electrical Engineering](https://saee.ustb.edu.cn/) at the University of Science and Technology Beijing (USTB) in 2026, under the supervision of [Qing Li](https://saee.ustb.edu.cn/szdw/xsjs2/kzkxygcx/346c13ee30504a0cb64c4bc213693ee2.htm).

**Research interests** · Video understanding and multimodal learning

If you’d like to explore a research idea together or pool GPU resources for a shared experiment, I’d love to hear from you.

Email: [{{ site.author.email }}](mailto:{{ site.author.email }})

# <span aria-hidden="true">🔥</span> Latest News
{: #news }

- *2026.12*: 🎉 One paper has been accepted to **ICLR 2027**! See you in San Francisco!

{% for group in site.data.publications %}
<h1 id="{{ group.anchor }}">
  <span class="publication-heading">
    <span><span aria-hidden="true">{{ group.icon }}</span> {{ group.heading }}</span>
    <small><sup>†</sup> Corresponding author.</small>
  </span>
</h1>

{% for paper in group.papers %}
{% include publication.html %}
{% endfor %}
{% endfor %}

# <span aria-hidden="true">🎓</span> Education
{: #education }

<div class="education-list">
  <section class="education-entry">
    <a href="https://www.bupt.edu.cn/" target="_blank" rel="noopener">
      <img class="school-seal" src="images/bupt-seal.svg" alt="Beijing University of Posts and Telecommunications homepage">
    </a>
    <div>
      <h2>Beijing University of Posts and Telecommunications</h2>
      <p>Ph.D. candidate in Computer Science and Technology, <a href="https://scs.bupt.edu.cn/">School of Computer Science</a> <span class="education-dates">· Sep 2026 – Present</span></p>
      <p>Advised by <a href="https://teacher.bupt.edu.cn/zhaoshuai">Shuai Zhao</a>.</p>
    </div>
  </section>
  <section class="education-entry">
    <a href="https://www.ustb.edu.cn/" target="_blank" rel="noopener">
      <img class="school-seal" src="images/ustb-seal.svg" alt="University of Science and Technology Beijing homepage">
    </a>
    <div>
      <h2>University of Science and Technology Beijing</h2>
      <p>B.Eng. in Automation, <a href="https://saee.ustb.edu.cn/">School of Automation and Electrical Engineering</a> <span class="education-dates">· Aug 2022 – Jun 2026</span></p>
      <p>GPA: 3.8/4.0 · Advised by <a href="https://saee.ustb.edu.cn/szdw/xsjs2/kzkxygcx/346c13ee30504a0cb64c4bc213693ee2.htm">Qing Li</a>.</p>
    </div>
  </section>
  <section class="education-entry">
    <a href="https://www.csu.edu.cn/" target="_blank" rel="noopener">
      <img class="school-seal" src="images/csu-seal.svg" alt="Central South University homepage">
    </a>
    <div>
      <h2>Central South University</h2>
      <p>Domestic exchange student in Automation, <a href="https://soa.csu.edu.cn/">School of Automation</a> <span class="education-dates">· Sep 2024 – Jan 2025</span></p>
      <p>I spent a semester taking courses at CSU during my undergraduate studies at USTB.</p>
    </div>
  </section>
</div>

# <span aria-hidden="true">🏆</span> Honors & Awards
{: #honors }

<ul class="honors-list">
  <li><span><strong>Outstanding Graduate</strong>, University of Science and Technology Beijing</span><time datetime="2026-06">Jun 2026</time></li>
  <li><span>Liu Qin Scholarship (Science and Technology Star)</span><time datetime="2026-04">Apr 2026</time></li>
  <li><span title="北京科技大学优秀三好学生">Outstanding All-Round Student, USTB</span><span><time datetime="2025-11">Nov 2025</time>, <time datetime="2024-11">Nov 2024</time>, <time datetime="2023-11">Nov 2023</time></span></li>
  <li><span>Zenith Steel Scholarship</span><span><time datetime="2025-11">Nov 2025</time>, <time datetime="2023-11">Nov 2023</time></span></li>
  <li><span>Bright Laser Technologies (BLT) Scholarship</span><time datetime="2024-11">Nov 2024</time></li>
  <li><span><strong>National First Prize</strong>, China Collegiate Computer Games Championship</span><time datetime="2023-08">Aug 2023</time></li>
</ul>

# <span aria-hidden="true">🤝</span> Collaborators
{: #collaborators }

- **[Haoran Tao](https://github.com/thr-0731)** — Institute of Automation, Chinese Academy of Sciences
- **[Chaomin Huang](https://orcid.org/0009-0005-7156-6823)** — Peking University Shenzhen Research Institute

{% if site.feedpulse_site_id and jekyll.environment == "production" %}
{% include visitors.html %}
{% endif %}
