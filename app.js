document.addEventListener('DOMContentLoaded', ()=> {
    const boxes = document.querySelectorAll('.drag-drop-box');
    const cards = document.querySelectorAll('.card');

    let insertCards;

    let closestCard, selectedCard;
    let top, clientPositionY, distanceDiff;
    let ontop = false;
    let onbottom = false;
    let boxDraggedOver;

    cards.forEach((card)=>{

        card.addEventListener('dragstart', ()=>{
    
            card.classList.add('dragged');
            boxes.forEach((box)=>{
                box.addEventListener('dragover', (e)=>{
    
                    e.preventDefault();
                    if (box.matches('.todo'))
                        insertCards = box.querySelectorAll('.card');
                    else if (box.matches('.progress'))
                        insertCards = box.querySelectorAll('.card');
                    else if (box.matches('.completion'))
                        insertCards = box.querySelectorAll('.card');
                    
                    boxDraggedOver = box;
                }); 
                
                box.addEventListener('drop', (e) => { // Add explicit drop event listener
                    e.preventDefault();
                });
            });

            card.addEventListener('drag', drag);

            card.addEventListener('dragend', (e)=> {
                e.preventDefault();
                card.classList.remove('dragged');
                selectedCard.classList.remove('bottomOutlined');
                selectedCard.classList.remove('topOutlined');
                
                if (insertCards.length == 0) {
                    boxDraggedOver.append(card);
                    return;
                }

                let dimentions = selectedCard.getBoundingClientRect();
                let topp = dimentions.top + (dimentions.height / 2)
                let distance = topp - e.clientY;

                if (distance > 0) {
                    onbottom = false;
                    ontop = true;
                } else {
                    ontop = false;
                    onbottom = true;
                }

                if (ontop) boxDraggedOver.insertBefore(card, selectedCard);
                if (onbottom) boxDraggedOver.insertBefore(card, selectedCard.nextElementSibling);
                
                let tag = card.querySelector('.tag');
                if (card.parentElement.matches('.todo')) tag.innerText = 'To do';
                else if (card.parentElement.matches('.progress')) tag.innerText = 'In progress';
                else tag.innerText = 'Completed';
                
            });
        });


        
    });

    function drag (e) {
            e.preventDefault();
            closestCard = Infinity;
            if (insertCards) {
                insertCards.forEach((each)=> {

                    inserCardDimentions = each.getBoundingClientRect();
                    
                    top = inserCardDimentions.top + (inserCardDimentions.height / 2)
                    clientPositionY = e.clientY;
                    distanceDiff = top - clientPositionY;
    
                    if (distanceDiff > 0) {
                        onbottom = false;
                        ontop = true;
                    } else {
                        ontop = false;
                        onbottom = true;
                    }
                    
                    distanceDiff = Math.abs(distanceDiff);
                    if (closestCard > distanceDiff) {
                        if (selectedCard) {
                            selectedCard.classList.remove('bottomOutlined');
                            selectedCard.classList.remove('topOutlined');
                        }
                        
                        selectedCard = each;
                        closestCard = distanceDiff;
                        if (ontop && !selectedCard.matches('.dragged')) {
                            selectedCard.classList.add('topOutlined');
    
                        } else if (onbottom && !selectedCard.matches('.dragged')) {
                            selectedCard.classList.add('bottomOutlined');
                        }
                    }
                });
            }
        }
});