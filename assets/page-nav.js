(function(){
  "use strict";
  var groups=[
    {title:"体验入口与总览",items:[
      ["培训考试体验","quickstart.html"],["功能导航入口","00_index.html"],["原功能导航目录","00_dashboard.html"],["登录与候考","01_login.html"],["平台总览","02_overview.html"]
    ]},
    {title:"教学端",items:[
      ["教材与课程","03_course.html"],["演示控制台","04_teach.html"],["学员跟练","05_train.html"],["想定案例库","06_case.html"],["分步讲解与标注","18_annotate.html"],["态势推演与注入","19_sim.html"],["任务规划与编组","20_mission.html"],["指令与复述确认","21_command.html"],["方法论工具箱","22_method.html"],["随堂测评与作业","23_quiz.html"],["讲义与材料生成","24_material.html"]
    ]},
    {title:"考核端",items:[
      ["题库管理","07_bank.html"],["组卷与试卷","08_paper.html"],["考试场次","09_session.html"],["考场监控","10_monitor.html"],["考生操作台","11_exam.html"],["评分台","12_score.html"],["复盘与档案","13_replay.html"],["推演引擎与编排","25_engine.html"],["情报研判与态势","26_intel.html"],["临机决断与时限","27_pressure.html"],["佐证包与证据链","28_evidence.html"],["复核与申诉仲裁","29_appeal.html"],["成绩发布与证书","31_cert.html"]
    ]},
    {title:"数据与保障",items:[
      ["分析与画像","14_analytics.html"],["设备与链路","15_device.html"],["班级与学员","16_class.html"],["系统管理","17_system.html"],["讲评与错题本","30_review.html"]
    ]}
  ];
  var menu=document.createElement("details");
  menu.className="global-page-nav";
  var summary=document.createElement("summary");
  summary.textContent="所有页面导航";
  menu.appendChild(summary);
  var panel=document.createElement("div");
  panel.className="page-nav-panel";
  groups.forEach(function(group){
    var section=document.createElement("section");
    section.className="page-nav-group";
    var heading=document.createElement("h3");
    heading.textContent=group.title;
    section.appendChild(heading);
    group.items.forEach(function(item){
      var link=document.createElement("a");
      link.href=item[1];
      link.textContent=item[0];
      section.appendChild(link);
    });
    panel.appendChild(section);
  });
  var home=document.createElement("section");
  home.className="page-nav-group page-nav-home";
  var homeLink=document.createElement("a");
  homeLink.href="../index.html";
  homeLink.textContent="平台首页";
  home.appendChild(homeLink);
  panel.appendChild(home);
  menu.appendChild(panel);
  var top=document.querySelector("header.top");
  if(top) top.appendChild(menu);
  else {menu.classList.add("is-floating");document.body.appendChild(menu);}
})();
