document.addEventListener("DOMContentLoaded",()=>{
    const questions_obj={
        questions:[
            {
                question: "Which of the following is a core TechNova value?",
                options: ["Speed", "Sustainability", "Security", "Style"],
                correctAnswer: 3,
                explanation: "Security is a core value at TechNova due to our enterprise clients."
            },
            {
                question: "What can be achieved using AI?",
                options: ["Speed", "Sustainability", "Security", "Style"],
                correctAnswer: 1,
                explanation: "AI helps to develop fast solutions but needs system design and basic understanding for improvement and dynamic requirements handling."
            },
            {
                question: "Which is OOP while writing code?",
                options: ["Speed", "Sustainability", "Security", "Style"],
                correctAnswer: 4,
                explanation: "It is a styling features that makes reusability and clean code possible."
            },
            {
                question: "Which of the following is essential for application to persist long time?",
                options: ["Speed", "Sustainability", "Security", "Style"],
                correctAnswer: 2,
                explanation: "Sustainability ensures scaling while considering cost and other factors."
            },
            {
                question: "What is important for designing features and expanding great software?",
                options: ["System Design", "OOP", "DSA", "Security"],
                correctAnswer: 1,
                explanation: "System Design is essential for good and stable design with new integration."
            }
        ]
    };
    let index=0;
    let correct=0;
    let wrong=0;
    let score;
    let hh,mm,ss;
    let value=-1;
    let timer=null;
    let seconds=0;
    const btn_one=document.getElementById('one');
    const btn_two=document.getElementById('two');
    const btn_three=document.getElementById('three');
    const btn_four=document.getElementById('four');
    const btn_submit=document.getElementById('submit');

    const question=document.getElementById('question');
    const welcome_message=document.querySelector('.welcome-message');
    const question_section=document.getElementById('question-section');
    const message=document.getElementById('message');
    const results_section=document.getElementById('results');

    const attempted_text=document.getElementById('attempt');
    const correct_text=document.getElementById('correct');
    const wrong_text=document.getElementById('wrong');
    const result_text=document.getElementById('result-text');
    const time_text=document.getElementById('time');
    const time_taken_text=document.getElementById('time-taken-text');

    document.startquiz=function(){
        if(welcome_message.classList.contains('flex'))
        {
            welcome_message.classList.remove('flex');
        }
        if(!welcome_message.classList.contains('hidden'))
        {
            welcome_message.classList.add('hidden');
        }
        if(question_section.classList.contains('hidden'))
        {
            question_section.classList.remove("hidden");
        }
        if(!question_section.classList.contains('flex'))
        {
            question_section.classList.add('flex');
        }
        index=0;
        correct=0;
        wrong=0;
        value=-1;
        seconds=0;
        attempted_text.textContent=`Attempted: ${(correct+wrong)}/5`;
        wrong_text.textContent=`Wrong: ${wrong}`;
        correct_text.textContent=`Correct: ${correct}`;
        document.loadquestion();
        document.formatTime();
        document.startTimer();
    }
    document.formatTime=function(){
        let sec=seconds;
        hh=Math.floor(sec/3600);
        sec%=3600;
        mm=Math.floor(sec/60);
        sec%=60;
        ss=sec;
        time_text.textContent =`Time: ${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}:${String(ss).padStart(2,'0')}`;
    }
    document.startTimer=function(){
        timer=setInterval (()=>{
            ++seconds;
            document.formatTime();
        },1000);
    }
    document.stopTimer = function(){
        clearInterval(timer);
        timer = null;
    };
    document.loadquestion=function(){
        btn_one.disabled=false;
        btn_two.disabled=false;
        btn_three.disabled=false;
        btn_four.disabled=false;
        btn_submit.disabled=false;
        question.textContent=`${index+1}.) ${questions_obj.questions[index].question}`;
        btn_one.textContent=`A.) ${questions_obj.questions[index].options[0]}`;
        btn_two.textContent=`B.) ${questions_obj.questions[index].options[1]}`;
        btn_three.textContent=`C.) ${questions_obj.questions[index].options[2]}`;
        btn_four.textContent=`D.) ${questions_obj.questions[index].options[3]}`;
        message.textContent=`Good Luck!`;
        document.select(-1);
        return;
    }
    document.select=function (val){
        if(val==1)
        {
            value=1;
            if(btn_one.classList.contains('base'))
            {
                btn_one.classList.remove('base');
            }
            if(!btn_one.classList.contains('highlight'))
            {
                btn_one.classList.add('highlight');
            }
            if(btn_two.classList.contains('highlight'))
            {
                btn_two.classList.remove('highlight');
            }
            if(!btn_two.classList.contains('base'))
            {
                btn_two.classList.add('base');
            }
            if(btn_three.classList.contains('highlight'))
            {
                btn_three.classList.remove('highlight');
            }
            if(!btn_three.classList.contains('base'))
            {
                btn_three.classList.add('base');
            }
            if(btn_four.classList.contains('highlight'))
            {
                btn_four.classList.remove('highlight');
            }
            if(!btn_four.classList.contains('base'))
            {
                btn_four.classList.add('base');
            }
        }
        else if(val==2)
        {
            value=2;
            if(!btn_one.classList.contains('base'))
            {
                btn_one.classList.add('base');
            }
            if(btn_one.classList.contains('highlight'))
            {
                btn_one.classList.remove('highlight');
            }
            if(!btn_two.classList.contains('highlight'))
            {
                btn_two.classList.add('highlight');
            }
            if(btn_two.classList.contains('base'))
            {
                btn_two.classList.remove('base');
            }
            if(btn_three.classList.contains('highlight'))
            {
                btn_three.classList.remove('highlight');
            }
            if(!btn_three.classList.contains('base'))
            {
                btn_three.classList.add('base');
            }
            if(btn_four.classList.contains('highlight'))
            {
                btn_four.classList.remove('highlight');
            }
            if(!btn_four.classList.contains('base'))
            {
                btn_four.classList.add('base');
            }
        }
        else if(val==3)
        {
            value=3;
            if(!btn_one.classList.contains('base'))
            {
                btn_one.classList.add('base');
            }
            if(btn_one.classList.contains('highlight'))
            {
                btn_one.classList.remove('highlight');
            }
            if(btn_two.classList.contains('highlight'))
            {
                btn_two.classList.remove('highlight');
            }
            if(!btn_two.classList.contains('base'))
            {
                btn_two.classList.add('base');
            }
            if(!btn_three.classList.contains('highlight'))
            {
                btn_three.classList.add('highlight');
            }
            if(btn_three.classList.contains('base'))
            {
                btn_three.classList.remove('base');
            }
            if(btn_four.classList.contains('highlight'))
            {
                btn_four.classList.remove('highlight');
            }
            if(!btn_four.classList.contains('base'))
            {
                btn_four.classList.add('base');
            }
        }
        else if(val==4)
        {
            value=4;
            if(!btn_one.classList.contains('base'))
            {
                btn_one.classList.add('base');
            }
            if(btn_one.classList.contains('highlight'))
            {
                btn_one.classList.remove('highlight');
            }
            if(btn_two.classList.contains('highlight'))
            {
                btn_two.classList.remove('highlight');
            }
            if(!btn_two.classList.contains('base'))
            {
                btn_two.classList.add('base');
            }
            if(btn_three.classList.contains('highlight'))
            {
                btn_three.classList.remove('highlight');
            }
            if(!btn_three.classList.contains('base'))
            {
                btn_three.classList.add('base');
            }
            if(!btn_four.classList.contains('highlight'))
            {
                btn_four.classList.add('highlight');
            }
            if(btn_four.classList.contains('base'))
            {
                btn_four.classList.remove('base');
            }
        }
        else
        {
            value=-1;
            if(!btn_one.classList.contains('base'))
            {
                btn_one.classList.add('base');
            }
            if(btn_one.classList.contains('highlight'))
            {
                btn_one.classList.remove('highlight');
            }
            if(btn_one.classList.contains('correct_option'))
            {
                btn_one.classList.remove('correct_option');
            }
            if(btn_one.classList.contains('wrong_option'))
            {
                btn_one.classList.remove('wrong_option');
            }

            if(!btn_two.classList.contains('base'))
            {
                btn_two.classList.add('base');
            }
            if(btn_two.classList.contains('highlight'))
            {
                btn_two.classList.remove('highlight');
            }
            if(btn_two.classList.contains('correct_option'))
            {
                btn_two.classList.remove('correct_option');
            }
            if(btn_two.classList.contains('wrong_option'))
            {
                btn_two.classList.remove('wrong_option');
            }

            if(!btn_three.classList.contains('base'))
            {
                btn_three.classList.add('base');
            }
            if(btn_three.classList.contains('highlight'))
            {
                btn_three.classList.remove('highlight');
            }
            if(btn_three.classList.contains('correct_option'))
            {
                btn_three.classList.remove('correct_option');
            }
            if(btn_three.classList.contains('wrong_option'))
            {
                btn_three.classList.remove('wrong_option');
            }

            if(!btn_four.classList.contains('base'))
            {
                btn_four.classList.add('base');
            }
            if(btn_four.classList.contains('highlight'))
            {
                btn_four.classList.remove('highlight');
            }
            if(btn_four.classList.contains('correct_option'))
            {
                btn_four.classList.remove('correct_option');
            }
            if(btn_four.classList.contains('wrong_option'))
            {
                btn_four.classList.remove('wrong_option');
            }
        }
        return;
    }
    document.submitAnswer=function(){
        if(value!=1 && value!=2 && value!=3 && value!=4)
        {
            message.textContent=`Please Select an option! Atleast Try your luck!`
            return;
        }
        btn_one.disabled=true;
        btn_two.disabled=true;
        btn_three.disabled=true;
        btn_four.disabled=true;
        btn_submit.disabled=true;
        if(value==questions_obj.questions[index].correctAnswer)
        {
            message.textContent=`Correct! ${questions_obj.questions[index].explanation}`;
            ++correct;
            attempted_text.textContent=`Attempted: ${(correct+wrong)}/5`;
            correct_text.textContent=`Correct: ${correct}`;
            wrong_text.textContent=`Wrong: ${wrong}`;
            if(value==1)
            {
                if(btn_one.classList.contains('highlight'))
                {
                    btn_one.classList.remove('highlight');
                }
                btn_one.classList.add('correct_option');
            }
            else if(value==2)
            {
                if(btn_two.classList.contains('highlight'))
                {
                    btn_two.classList.remove('highlight');
                }
                btn_two.classList.add('correct_option');
            }
            else if(value==3)
            {
                if(btn_three.classList.contains('highlight'))
                {
                    btn_three.classList.remove('highlight');
                }
                btn_three.classList.add('correct_option');
            }
            else if(value==4)
            {
                if(btn_four.classList.contains('highlight'))
                {
                    btn_four.classList.remove('highlight');
                }
                btn_four.classList.add('correct_option');
            }
            ++index;
        }
        else{
            message.textContent=`Wrong! ${questions_obj.questions[index].explanation}`; 
            ++wrong;
            attempted_text.textContent=`Attempted: ${(correct+wrong)}/5`;
            wrong_text.textContent=`Wrong: ${wrong}`;
            correct_text.textContent=`Correct: ${correct}`;
            let correct_val=questions_obj.questions[index].correctAnswer;
            if(value==1)
            {
                if(btn_one.classList.contains('highlight'))
                {
                    btn_one.classList.remove('highlight');
                }
                btn_one.classList.add('wrong_option');
            }
            else if(value==2)
            {
                if(btn_two.classList.contains('highlight'))
                {
                    btn_two.classList.remove('highlight');
                }
                btn_two.classList.add('wrong_option');
            }
            else if(value==3)
            {
                if(btn_three.classList.contains('highlight'))
                {
                    btn_three.classList.remove('highlight');
                }
                btn_three.classList.add('wrong_option');
            }
            else if(value==4)
            {
                if(btn_four.classList.contains('highlight'))
                {
                    btn_four.classList.remove('highlight');
                }
                btn_four.classList.add('wrong_option');
            }

            if(correct_val==1)
            {
                if(btn_one.classList.contains('base'))
                {
                    btn_one.classList.remove('base');
                }
                btn_one.classList.add('correct_option');
            }
            else if(correct_val==2)
            {
                if(btn_two.classList.contains('base'))
                {
                    btn_two.classList.remove('base');
                }
                btn_two.classList.add('correct_option');
            }
            else if(correct_val==3)
            {
                if(btn_three.classList.contains('base'))
                {
                    btn_three.classList.remove('base');
                }
                btn_three.classList.add('correct_option');
            }
            else if(correct_val==4)
            {
                if(btn_four.classList.contains('base'))
                {
                    btn_four.classList.remove('base');
                }
                btn_four.classList.add('correct_option');
            }
            ++index;
        }
        if(index<5)
        {
            setTimeout(()=>{
                document.loadquestion();
                value=-1;
            },4000);
        }
        else
        {
            setTimeout(()=>{
                document.stopTimer();
                document.endquiz();
                value=-1;
            },4000);
        }
    }
    document.endquiz=function(){
        if(!question_section.classList.contains('hidden'))
        {
            question_section.classList.add("hidden");
        }
        if(question_section.classList.contains('flex'))
        {
            question_section.classList.remove('flex');
        }
        if(results_section.classList.contains('hidden'))
        {
            results_section.classList.remove('hidden');
        }
        if(!results_section.classList.contains('flex'))
        {
            results_section.classList.add('flex');
        }
        score=(correct/5)*100;

        if(score>80)
        {
            result_text.innerHTML=`Your Score is <b>${score}%</b>. Excellent! You’re off to a great start.`;
        }
        else if(score>=60)
        {
            result_text.innerHTML=`Your Score is <b>${score}%</b>. Nice job! Review our documentation to improve`;
        }
        else{
            result_text.innerHTML=`Your Score is <b>${score}%</b>. Don’t worry — visit our onboarding resources again.`;
        }
        time_taken_text.textContent=`Time Taken: ${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}:${String(ss).padStart(2,'0')}`;
    }
    document.home=function(){
        if(!welcome_message.classList.contains('flex'))
        {
            welcome_message.classList.add('flex');
        }
        if(welcome_message.classList.contains('hidden'))
        {
            welcome_message.classList.remove('hidden');
        }
        if(!results_section.classList.contains('hidden'))
        {
            results_section.classList.add('hidden');
        }
        if(results_section.classList.contains('flex'))
        {
            results_section.classList.remove('flex');
        }

    }
})
    
    