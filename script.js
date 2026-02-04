document.addEventListener('DOMContentLoaded', () => {
    const todoTitleInput = document.getElementById('todo-title-input');
    const todoDetailsInput = document.getElementById('todo-details-input');
    const addButton = document.getElementById('add-button');
    const todoList = document.getElementById('todo-list');
    const LOCAL_STORAGE_KEY = 'viveTodoList'; // localStorage에서 사용할 키

    // localStorage에서 투두 목록을 불러오는 함수
    function getTodosFromStorage() {
        const todosJson = localStorage.getItem(LOCAL_STORAGE_KEY);
        return todosJson ? JSON.parse(todosJson) : [];
    }

    // localStorage에 투두 목록을 저장하는 함수
    function saveTodosToStorage(todosArray) {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(todosArray));
    }

    // 투두 항목 하나를 DOM에 렌더링하는 함수
    function renderTodoItem(todo) {
        const listItem = document.createElement('li');

        // 헤더 영역: 제목과 액션 버튼 포함
        const header = document.createElement('div');
        header.classList.add('todo-item-header');

        // 제목 스팬
        const titleSpan = document.createElement('span');
        titleSpan.textContent = todo.title;

        // 액션 버튼 컨테이너
        const itemActions = document.createElement('div');
        itemActions.classList.add('item-actions');

        // 상세보기/숨기기 버튼
        const viewDetailsButton = document.createElement('button');
        viewDetailsButton.classList.add('view-details-button');
        // 초기 버튼 텍스트 설정 (상세 내용이 있을 경우 '상세보기', 없으면 '상세보기')
        viewDetailsButton.textContent = '상세보기'; 

        // 삭제 버튼
        const deleteButton = document.createElement('button');
        deleteButton.textContent = '삭제';
        deleteButton.classList.add('delete-button');

        // 상세 내용 div (기본적으로 숨김)
        const detailsDiv = document.createElement('div');
        detailsDiv.classList.add('todo-details');
        detailsDiv.textContent = todo.details || '상세 내용이 없습니다.';

        // 상세보기/숨기기 버튼 이벤트 리스너
        viewDetailsButton.addEventListener('click', () => {
            detailsDiv.classList.toggle('visible');
            viewDetailsButton.textContent = detailsDiv.classList.contains('visible') ? '숨기기' : '상세보기';
        });

        // 삭제 버튼 이벤트 리스너
        deleteButton.addEventListener('click', () => {
            // DOM에서 항목 제거
            todoList.removeChild(listItem);
            // localStorage에서 해당 항목 제거
            const currentTodos = getTodosFromStorage();
            const updatedTodos = currentTodos.filter(t => t.id !== todo.id);
            saveTodosToStorage(updatedTodos);
        });

        // DOM 구조 조립
        header.appendChild(titleSpan);
        itemActions.appendChild(viewDetailsButton);
        itemActions.appendChild(deleteButton);
        header.appendChild(itemActions);

        listItem.appendChild(header);
        listItem.appendChild(detailsDiv);

        todoList.appendChild(listItem);
    }

    // 새로운 투두를 추가하는 함수
    function addTodo() {
        const title = todoTitleInput.value.trim();
        const details = todoDetailsInput.value.trim();

        if (title === '') {
            alert('제목을 입력해주세요!');
            return;
        }

        // 새로운 투두 객체 생성 (고유 ID 포함)
        const newTodo = {
            id: Date.now().toString(), // 간단한 고유 ID 생성
            title: title,
            details: details
        };

        // DOM에 새 투두 항목 렌더링
        renderTodoItem(newTodo);

        // localStorage에 저장
        const currentTodos = getTodosFromStorage();
        currentTodos.push(newTodo);
        saveTodosToStorage(currentTodos);

        // 입력 필드 초기화
        todoTitleInput.value = '';
        todoDetailsInput.value = '';
        todoTitleInput.focus();
    }

    // 페이지 로드 시 localStorage에서 투두 불러오기
    document.addEventListener('DOMContentLoaded', () => {
        const savedTodos = getTodosFromStorage();
        savedTodos.forEach(todo => {
            renderTodoItem(todo);
        });

        // 이벤트 리스너 설정 (새로운 투두 추가 버튼, 제목 입력 필드)
        addButton.addEventListener('click', addTodo);
        todoTitleInput.addEventListener('keypress', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault(); // 기본 Enter 동작 방지
                addTodo();
            }
        });
    });
});